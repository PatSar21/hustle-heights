import { describe, it, expect, beforeEach, vi } from 'vitest';

// localStorage stand-in for node
const mem = new Map<string, string>();
vi.stubGlobal('localStorage', { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v), removeItem: (k: string) => void mem.delete(k) });

const { cloudWins } = await import('../src/platform/server');
const { SAVE_KEY } = await import('../src/game/save');
const put = (f: object) => mem.set(SAVE_KEY, JSON.stringify({ v: 1, g: {}, ...f }));
const T = Date.parse('2026-11-17T10:00:00Z');

describe('cloud save: newest wins', () => {
  beforeEach(() => mem.clear());
  it('no local save: take the cloud', () => { expect(cloudWins(new Date(T).toISOString())).toBe(true); });
  it('cloud unchanged since last sync: keep local', () => {
    put({ at: T + 60000, sat: new Date(T).toISOString() });
    expect(cloudWins(new Date(T).toISOString())).toBe(false);
  });
  it('only the cloud changed (other device): take the cloud', () => {
    put({ at: T + 1000, sat: new Date(T).toISOString() });
    expect(cloudWins(new Date(T + 3600000).toISOString())).toBe(true);
  });
  it('both changed: the newer one wins', () => {
    put({ at: T + 7200000, sat: new Date(T).toISOString() });
    expect(cloudWins(new Date(T + 3600000).toISOString())).toBe(false);
    put({ at: T + 1800000, sat: new Date(T).toISOString() });
    expect(cloudWins(new Date(T + 3600000).toISOString())).toBe(true);
  });
  it('never synced: the newer one wins', () => {
    put({ at: T });
    expect(cloudWins(new Date(T + 1000).toISOString())).toBe(true);
    expect(cloudWins(new Date(T - 1000).toISOString())).toBe(false);
  });
});
