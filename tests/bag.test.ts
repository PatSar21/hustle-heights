import { describe, it, expect } from 'vitest';
import { freshBag, ensureBag, useItem, tick, openBox, claimSmall, claimBig, supplyDrops, addItem, DROP_EVERY, HEAT_LEVEL, boxText } from '../src/game/bag';

const wallet = (lvl = HEAT_LEVEL) => ({ gems: 0, shards: 0, crystals: 0, lvl });

describe('Stash', () => {
  it('boxes give exactly what the shop text says', () => {
    const g = wallet(), b = freshBag();
    b.street = 1; b.vault = 1; b.gold = 1;
    openBox(g, b, 'street', false); openBox(g, b, 'vault', false); openBox(g, b, 'gold', false);
    expect(g.gems).toBe(25 + 100 + 400);
    expect(b.id.count).toBe(1); expect(b.phone.count).toBe(1);
    expect(g.shards).toBe(1); expect(g.crystals).toBe(1);
    expect(b.street + b.vault + b.gold).toBe(0);
  });
  it('opens at most what is there', () => {
    const g = wallet(), b = freshBag(); b.vault = 3;
    expect(openBox(g, b, 'vault', false, 10)).toBe(3);
    expect(g.gems).toBe(300);
    expect(boxText('vault', 3)).toBe('Got: 300 diamonds + 3× Burner Phone + 3 Rep Shards');
    expect(openBox(g, b, 'vault', false)).toBe(0);
  });
  it('items run for their time and only one at a time', () => {
    const b = freshBag(); addItem(b, 'id', 2);
    expect(useItem(b, 'id')).toBe(true);
    expect(useItem(b, 'id')).toBe(false);
    tick(b, 119); expect(b.id.left).toBe(1);
    tick(b, 5); expect(b.id.left).toBe(0);
    expect(useItem(b, 'id')).toBe(true); expect(b.id.count).toBe(0);
  });
  it('heat fills from level 15, VIP 25 % faster, rewards when full', () => {
    const low = wallet(14), b0 = freshBag(); b0.vault = 1; openBox(low, b0, 'vault', false);
    expect(b0.small).toBe(0);
    const g = wallet(), b = freshBag(); b.vault = 4;
    openBox(g, b, 'vault', true, 4);
    expect(b.small).toBe(100); expect(b.big).toBe(50);
    expect(claimSmall(b)).toBe(true); expect(b.id.count).toBe(1); expect(b.small).toBe(0);
    expect(claimBig(b)).toBe(false);
    b.big = 100; expect(claimBig(b)).toBe(true); expect(b.vault).toBe(1);
  });
  it('fills missing fields of older saves', () => {
    const g: any = { bag: { street: 2 } }; const b = ensureBag(g);
    expect(b.street).toBe(2); expect(b.charm).toEqual({ count: 0, left: 0 }); expect(b.small).toBe(0);
  });
  it('supply drops: one per hour, at most 24', () => {
    const g: any = { gems: 0, shards: 0, crystals: 0 }, b = freshBag(), t0 = 1_000_000;
    expect(supplyDrops(g, b, t0)).toBe(0);
    expect(supplyDrops(g, b, t0 + DROP_EVERY - 1)).toBe(0);
    expect(supplyDrops(g, b, t0 + 2 * DROP_EVERY + 5)).toBe(2);
    expect(g.gems).toBe(40); expect(b.street).toBe(2); expect(b.id.count).toBe(2);
    expect(supplyDrops(g, b, t0 + 100 * DROP_EVERY)).toBe(24);
    expect(supplyDrops(g, b, t0 + 100 * DROP_EVERY + 10)).toBe(0);
  });
});
