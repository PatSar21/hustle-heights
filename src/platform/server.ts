// Connection to the game server (Supabase, see supabase/). Everything here is optional: without
// VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY, or without network, the game runs on the device
// alone as before.
//
// Account: an anonymous account per install (no e-mail, no name). Linking it to Sign in with
// Apple / Google comes later so a save survives a new phone.
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { Capacitor } from '@capacitor/core';
import { Preferences } from '@capacitor/preferences';
import { setServerTime, now } from './clock';
import { readFile, markSynced, writeCloud, SAVE_KEY } from '../game/save';

const URL_ = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

let sb: SupabaseClient | null = null;
let online = false;
let hello: Hello | null = null;

export interface Hello {
  now: string; last_seen: string | null; created_at: string; save_at: string | null; save_version: number | null;
  nick: string | null; lb_on: boolean; hall_on: boolean; ring_code: string | null;
}

export const serverConfigured = () => !!(URL_ && KEY);
export const serverOnline = () => online;
export const serverHello = () => hello;

// Keep the sign-in in native storage on phones (the web view's storage can be cleared by iOS).
const nativeStorage = {
  getItem: async (k: string) => (await Preferences.get({ key: k })).value,
  setItem: async (k: string, v: string) => { await Preferences.set({ key: k, value: v }); },
  removeItem: async (k: string) => { await Preferences.remove({ key: k }); },
};

function client(): SupabaseClient | null {
  if (!serverConfigured()) return null;
  if (!sb) sb = createClient(URL_!, KEY!, { auth: { persistSession: true, autoRefreshToken: true, storage: Capacitor.isNativePlatform() ? nativeStorage : undefined } });
  return sb;
}

async function rpc<T>(fn: string, args?: Record<string, unknown>): Promise<T> {
  const c = client();
  if (!c) throw new Error('no server');
  const { data, error } = await c.rpc(fn, args);
  if (error) throw error;
  return data as T;
}

const withTimeout = <T>(p: Promise<T>, ms: number) =>
  Promise.race([p, new Promise<never>((_, no) => setTimeout(() => no(new Error('timeout')), ms))]);

/**
 * At start, before the game reads its save: sign in, take the server time and pick the newer of
 * the local and the cloud save. Gives up after a few seconds (offline play).
 */
export async function connectAtBoot(ms = 4000): Promise<void> {
  const c = client();
  if (!c) return;
  try {
    await withTimeout((async () => {
      const { data } = await c.auth.getSession();
      if (!data.session) { const r = await c.auth.signInAnonymously(); if (r.error) throw r.error; }
      hello = await rpc<Hello>('hello');
      setServerTime(hello.now);
      online = true;
      // offline time counts from the later of the two "last seen" marks
      const local = +(localStorage.getItem('bb_lastSeen') || 0), srv = hello.last_seen ? Date.parse(hello.last_seen) : 0;
      if (srv > local) localStorage.setItem('bb_lastSeen', String(srv));
      if (hello.save_at && cloudWins(hello.save_at)) {
        const p = await rpc<{ data: Record<string, any> | null; version: number; save_at: string }>('pull_save');
        if (p.data) writeCloud(p.data, p.version, p.save_at);
      }
    })(), ms);
  } catch (e) {
    online = false;
    console.warn('server not reachable, playing offline', e);
  }
}

/** Newest save wins. Local "at" is on the game clock, which is server time once synced. */
export function cloudWins(cloudAt: string): boolean {
  const f = readFile();
  if (!f) return true;
  const c = Date.parse(cloudAt);
  if (f.sat && Date.parse(f.sat) >= c) return false; // cloud has nothing new
  if (f.sat && f.at <= Date.parse(f.sat) + 2000) return true; // only the cloud changed
  return c > f.at; // both changed: the newer one
}

export interface BoardStats { maxFloor: number; beaten: number; prestige: number; completion: number; paid: boolean; crew: string; outfit: string }

let pushing = false;
/**
 * Sends the local save to the cloud. Returns 'reload' when another device saved a newer game
 * (the local save was replaced, the game should restart from it).
 */
export async function pushSave(stats: BoardStats): Promise<'ok' | 'reload' | 'skip'> {
  if (!online || pushing) return 'skip';
  const f = readFile();
  if (!f) return 'skip';
  pushing = true;
  try {
    type R = { ok: boolean; conflict?: boolean; now: string; save_at: string; version?: number; data?: Record<string, any> };
    let r = await rpc<R>('push_save', { p_version: f.v, p_data: f.g, p_base: f.sat ?? null, p_stats: stats });
    setServerTime(r.now);
    if (r.conflict) {
      if (Date.parse(r.save_at) > f.at && r.data) { writeCloud(r.data, r.version ?? f.v, r.save_at); return 'reload'; }
      r = await rpc<R>('push_save', { p_version: f.v, p_data: f.g, p_base: f.sat ?? null, p_stats: stats, p_force: true });
    }
    if (r.ok) markSynced(r.save_at);
    return 'ok';
  } catch (e) {
    console.warn('cloud save failed', e);
    return 'skip';
  } finally {
    pushing = false;
  }
}

export interface BoardRow { rank: number; nick: string; finish_days: number | null; prestige: number; completion: number; max_floor: number; paid: boolean; crew: string | null; outfit: string | null }
export type BoardKind = 'finish' | 'prestige' | 'completion' | 'floor';
export const boardTop = (kind: BoardKind) => rpc<{ rows: BoardRow[]; me: { rank: number } | null }>('board_top', { p_kind: kind });
export const setBoard = (on: boolean, nick?: string) => rpc<{ ok: boolean; error?: 'nick' | 'taken'; nick?: string }>('set_board', { p_on: on, p_nick: nick ?? null });
export const claimRing = () => rpc<{ ok: boolean; code?: string; error?: string }>('claim_ring');
export const setHall = (on: boolean) => rpc<{ ok: boolean }>('set_hall', { p_on: on });
export const hallOfKings = () => rpc<{ nick: string; at: string }[]>('hall_of_kings');

/** Deletes the account and everything stored for it on the server. */
export async function deleteAccount(): Promise<boolean> {
  if (!online) return !serverConfigured();
  try {
    await rpc('delete_me');
    await client()!.auth.signOut({ scope: 'local' });
    return true;
  } catch (e) {
    console.warn('delete failed', e);
    return false;
  }
}

/**
 * Asks the server to check a store purchase with Apple / Google. 'ok' = grant it, 'no' = the
 * store says it is not valid, 'later' = try again later (offline, store not reachable).
 */
export async function verifyPurchase(p: { platform: string; product: string; transactionId: string; purchaseToken?: string; consumable: boolean }): Promise<'ok' | 'no' | 'later'> {
  const c = client();
  if (!c) return 'ok'; // no server configured (development build): the store's answer is all we have
  if (!online) return 'later';
  try {
    const { data, error } = await c.functions.invoke('verify-purchase', { body: p });
    if (error) return 'later';
    return data?.ok ? 'ok' : data?.error === 'store' ? 'later' : 'no';
  } catch {
    return 'later';
  }
}

export { SAVE_KEY, now };
