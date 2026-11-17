// Save game and new-game state.
//
// The design prototype always starts in a demo state (floor 24, $2.4M, Boss 5) and never
// saves. This module adds what a real game needs:
//   - freshState(): the state of a brand-new player
//   - load()/save(): the save game on the device (versioned JSON)
// Cloud save and server time come later (server stage) and will build on the same JSON.

import { freshBag } from './bag';
import { now } from '../platform/clock';

export const SAVE_KEY = 'bb_save';
export const SAVE_VERSION = 1;

/** Fields of the game state that only live while the app runs (animation, dialogs, ...). */
const TRANSIENT = new Set([
  'mode', 'hold', 'hcd', 't', 'parts', 'texts', 'shake', 'fade', 'fdir', 'banner', 'bt', 'chal', 'chalRes', 'acT',
  'hinted', 'sheet', 'toast', 'toastT', 'nodes', 'boss', 'rain', 'crew', 'runDrop', 'runCash', 'runT', 'stop', 'next',
  'quick', 'away', 'dc', 'ambT', 'founderShow', 'mus', 'snd', 'vib', 'calm', 'bigTxt', 'golden', 'dropT',
]);

/** State of a new player. Values follow the README (Zustand) and the challenge reset in the prototype. */
export function freshState(): Record<string, any> {
  return {
    floor: 1, maxFloor: 1, run: 1, nextRun: 1,
    cash: 0, gems: 0, shards: 0, crystals: 0, crystalsMade: 0, favors: 0, favBought: 0,
    tapLv: 0, powLv: 0, spdLv: 0, crewLv: [0, 0, 0, 0, 0],
    cr: { dmg: 0, spd: 0, tools: 0, boots: 0, fire: 0, nose: 0 },
    goods: {}, bossLv: 1, bossCd: 0, bossCdMax: 1,
    claimed: {}, chalDone: {}, tree: {}, keys: 0,
    intel: 0, intelBank: 0, intelDay: '', intelToday: 0, intelAcc: 0, delivered: 0, craftedSince: false,
    tip: 'trash', tipT: 1800, buff: 0,
    nShard: 600, nLucky: 900,
    owned: {}, freeCd: 0, lvl: 1, xp: 0, cred: 0, credSpent: 0, lp: [0, 0, 0, 0, 0], layLows: 0,
    outfit: ['street', 'street', 'street', 'street', 'street'], ownO: { street: 1 },
    gads: [
      { id: 'fire', n: 'FIRECRACKER', ch: 2, rt: 0, rec: 8, col: '#ff8a2b' },
      { id: 'grab', n: 'CASH GRAB', ch: 0, rt: 0, rec: 14, col: '#5be37a' },
      { id: 'pick', n: 'LOCKPICK', ch: 0, rt: 0, rec: 20, col: '#ffc23d' },
    ],
    tut: 99, tutSeen: false, ageSet: false,
    bag: freshBag(),
  };
}

/** The part of the live state that goes into the save game. */
export function snapshot(g: Record<string, any>, saveKeys: string[]): Record<string, any> {
  const out: Record<string, any> = {};
  for (const k of Object.keys(g)) {
    if (TRANSIENT.has(k) || typeof g[k] === 'function') continue;
    out[k] = g[k];
  }
  // During a challenge the live state is a separate run. Save the real run instead.
  if (g.chal && g.chal.saved) for (const k of saveKeys) out[k] = g.chal.saved[k];
  return JSON.parse(JSON.stringify(out));
}

/** at: when it was written (game clock). sat: server time of the last successful cloud sync. */
export interface SaveFile { v: number; at: number; sat?: string; g: Record<string, any> }

export function readFile(storage: Storage = localStorage): SaveFile | null {
  try {
    const raw = storage.getItem(SAVE_KEY);
    if (!raw) return null;
    const f = JSON.parse(raw) as SaveFile;
    return f && typeof f === 'object' && f.g ? migrate(f) : null;
  } catch {
    return null;
  }
}

/** Notes that the local save matches the cloud save stored at server time sat. */
export function markSynced(sat: string, storage: Storage = localStorage) {
  const f = readFile(storage);
  if (!f) return;
  f.sat = sat;
  try { storage.setItem(SAVE_KEY, JSON.stringify(f)); } catch { /* ignore */ }
}

/** Replaces the local save with a cloud save. */
export function writeCloud(data: Record<string, any>, version: number, sat: string, storage: Storage = localStorage) {
  const f: SaveFile = migrate({ v: version, at: Date.parse(sat), sat, g: data });
  storage.setItem(SAVE_KEY, JSON.stringify(f));
}

export function load(storage: Storage = localStorage): Record<string, any> | null {
  return readFile(storage)?.g ?? null;
}

export function save(g: Record<string, any>, saveKeys: string[], storage: Storage = localStorage): boolean {
  try {
    const f: SaveFile = { v: SAVE_VERSION, at: now(), sat: readFile(storage)?.sat, g: snapshot(g, saveKeys) };
    storage.setItem(SAVE_KEY, JSON.stringify(f));
    return true;
  } catch {
    return false;
  }
}

export function wipe(storage: Storage = localStorage) {
  for (const k of [SAVE_KEY, 'bb_settings', 'bb_lastSeen']) {
    try { storage.removeItem(k); } catch { /* ignore */ }
  }
}

function migrate(f: SaveFile): SaveFile {
  // v1 is the first version. Fields added later are filled in here.
  const g = f.g;
  if (Array.isArray(g.crewLv)) while (g.crewLv.length < 5) g.crewLv.push(0); // 5th crew member
  if (Array.isArray(g.outfit)) while (g.outfit.length < 5) g.outfit.push('street');
  // first city renamed BACKSTREET → HARBORSIDE: keep a collected album reward
  if (g.albPaid && g.albPaid['BACKSTREET LOOT']) { g.albPaid['HARBORSIDE LOOT'] = 1; delete g.albPaid['BACKSTREET LOOT']; }
  return f;
}
