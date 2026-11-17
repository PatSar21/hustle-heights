import { describe, it, expect } from 'vitest';
import { freshState, snapshot, save, load, wipe, SAVE_KEY } from '../src/game/save';

class MemStorage {
  m = new Map<string, string>();
  get length() { return this.m.size; }
  clear() { this.m.clear(); }
  getItem(k: string) { return this.m.has(k) ? this.m.get(k)! : null; }
  key(i: number) { return [...this.m.keys()][i] ?? null; }
  removeItem(k: string) { this.m.delete(k); }
  setItem(k: string, v: string) { this.m.set(k, String(v)); }
}

describe('save game', () => {
  it('a new player starts on floor 1 with nothing', () => {
    const g = freshState();
    expect(g.floor).toBe(1);
    expect(g.cash).toBe(0);
    expect(g.bossLv).toBe(1);
    expect(g.crewLv).toEqual([0, 0, 0, 0]);
  });
  it('round-trips through storage and leaves out running effects', () => {
    const st = new MemStorage() as unknown as Storage;
    const g = { ...freshState(), cash: 1234, parts: [{ x: 1 }], toast: 'hi', nodes: [1, 2] };
    expect(save(g, [], st)).toBe(true);
    const back = load(st)!;
    expect(back.cash).toBe(1234);
    expect(back.parts).toBeUndefined();
    expect(back.toast).toBeUndefined();
    expect(back.nodes).toBeUndefined();
  });
  it('during a challenge the real run is saved, not the challenge run', () => {
    const g = { ...freshState(), floor: 1, cash: 5, chal: { saved: { floor: 30, cash: 9e6 } } };
    const s = snapshot(g, ['floor', 'cash']);
    expect(s.floor).toBe(30);
    expect(s.cash).toBe(9e6);
    expect(s.chal).toBeUndefined();
  });
  it('broken data loads as no save', () => {
    const st = new MemStorage() as unknown as Storage;
    st.setItem(SAVE_KEY, '{oops');
    expect(load(st)).toBeNull();
  });
  it('wipe removes save and settings', () => {
    const st = new MemStorage() as unknown as Storage;
    save(freshState(), [], st); st.setItem('bb_settings', '{}');
    wipe(st);
    expect(st.getItem(SAVE_KEY)).toBeNull();
    expect(st.getItem('bb_settings')).toBeNull();
  });
});
