// The Stash: items, supply boxes and the Heat Meter, kept in the save game as g.bag.
//
// The prototype's Stash screen had its own fixed demo inventory and was not connected to the
// game. Everything here is new. Box contents follow the shop text ("Nothing here is random"):
//   Street Box = 25 diamonds + 1 Fake ID
//   Vault Box  = 100 diamonds + 1 Burner Phone + 1 Rep Shard
//   Gold Box   = 400 diamonds + 1 Rep Crystal
// Item effects (while the timer runs, only while the game is open):
//   Fake ID      +25 % damage in heists (boss fights), 2 min
//   Burner Phone crew swings 50 % faster, 3 min
//   Lucky Charm  a Lucky Find about every 30 s instead of every ~15 min, 2 min

export type ItemId = 'id' | 'phone' | 'charm';
export type BoxId = 'street' | 'vault' | 'gold';

export interface Slot { count: number; left: number }
export interface Bag {
  id: Slot; phone: Slot; charm: Slot;
  street: number; vault: number; gold: number;
  /** Heat Meter, 0-100 each. */
  small: number; big: number;
}

export const ITEM_KEYS: ItemId[] = ['id', 'phone', 'charm'];
export const ITEMS: Record<ItemId, { name: string; rarity: string; color: string; effect: string; dur: number }> = {
  id: { name: 'Fake ID', rarity: 'RARE', color: '#4c8dff', effect: '+25% heist damage', dur: 120 },
  phone: { name: 'Burner Phone', rarity: 'EPIC', color: '#a35cff', effect: '+50% crew speed', dur: 180 },
  charm: { name: 'Lucky Charm', rarity: 'LEGEND', color: '#ffc23d', effect: 'Lucky find every ~30 s', dur: 120 },
};

export interface BoxDef { name: string; gems: number; item?: ItemId; shards?: number; crystals?: number; heat: [number, number] }
export const BOXES: Record<BoxId, BoxDef> = {
  street: { name: 'Street Box', gems: 25, item: 'id', heat: [12, 4] },
  vault: { name: 'Vault Box', gems: 100, item: 'phone', shards: 1, heat: [25, 10] },
  gold: { name: 'Gold Box', gems: 400, crystals: 1, heat: [40, 20] },
};

/** Hustler level that unlocks the Heat Meter (text in the level info of the prototype). */
export const HEAT_LEVEL = 15;

export function freshBag(): Bag {
  return { id: { count: 0, left: 0 }, phone: { count: 0, left: 0 }, charm: { count: 0, left: 0 }, street: 0, vault: 0, gold: 0, small: 0, big: 0 };
}

/** Makes sure g.bag exists and has every field (older saves, demo state). */
export function ensureBag(g: { bag?: Partial<Bag> }): Bag {
  const f = freshBag(), b = (g.bag || {}) as Bag;
  for (const k of ITEM_KEYS) b[k] = Object.assign({ count: 0, left: 0 }, b[k]);
  for (const k of ['street', 'vault', 'gold', 'small', 'big'] as const) if (typeof b[k] !== 'number') b[k] = f[k];
  g.bag = b;
  return b;
}

export const active = (b: Bag, k: ItemId) => b[k].left > 0;

export function addItem(b: Bag, k: ItemId, n = 1) { b[k].count += n; }
export function addBox(b: Bag, k: BoxId, n = 1) { b[k] += n; }

/** Starts an item. Returns false if none is left or one is already running. */
export function useItem(b: Bag, k: ItemId): boolean {
  const s = b[k];
  if (s.left > 0 || s.count < 1) return false;
  s.count--; s.left = ITEMS[k].dur;
  return true;
}

/** Counts item timers down. */
export function tick(b: Bag, dt: number) {
  for (const k of ITEM_KEYS) if (b[k].left > 0) b[k].left = Math.max(0, b[k].left - dt);
}

export interface Wallet { gems: number; shards: number; crystals: number; bag?: Partial<Bag>; lvl?: number }

/** Adds Heat to both meters (only from HEAT_LEVEL on). VIP Card: fills 25 % faster. */
export function addHeat(g: Wallet, b: Bag, box: BoxId, vip: boolean, n = 1) {
  if ((g.lvl || 0) < HEAT_LEVEL) return;
  const m = vip ? 1.25 : 1, [s, l] = BOXES[box].heat;
  b.small = Math.min(100, b.small + s * m * n);
  b.big = Math.min(100, b.big + l * m * n);
}

/** Opens up to n boxes of one kind. Returns how many were opened. */
export function openBox(g: Wallet, b: Bag, box: BoxId, vip: boolean, n = 1): number {
  const k = Math.min(n, b[box]);
  if (k < 1) return 0;
  const d = BOXES[box];
  b[box] -= k;
  g.gems += d.gems * k;
  if (d.item) addItem(b, d.item, k);
  if (d.shards) g.shards += d.shards * k;
  if (d.crystals) g.crystals += d.crystals * k;
  addHeat(g, b, box, vip, k);
  return k;
}

/** What a box gives, for the drop line. */
export function boxText(box: BoxId, n: number): string {
  const d = BOXES[box], parts = [d.gems * n + ' diamonds'];
  if (d.item) parts.push((n > 1 ? n + '× ' : '') + ITEMS[d.item].name);
  if (d.shards) parts.push(d.shards * n + ' Rep Shard' + (d.shards * n > 1 ? 's' : ''));
  if (d.crystals) parts.push(d.crystals * n + ' Rep Crystal' + (d.crystals * n > 1 ? 's' : ''));
  return 'Got: ' + parts.join(' + ');
}

/** Heat Meter rewards. Small full → 1 Fake ID, big full → 1 Vault Box. */
export function claimSmall(b: Bag): boolean { if (b.small < 100) return false; b.small = 0; addItem(b, 'id'); return true; }
export function claimBig(b: Bag): boolean { if (b.big < 100) return false; b.big = 0; addBox(b, 'vault'); return true; }

/** Founders Bundle supply drop, once per real hour (fixed contents). At most 24 are kept. */
export const DROP_EVERY = 3600 * 1000;
export const DROP_MAX = 24;
export const DROP = { gems: 20, street: 1, id: 1 };
/** Grants the drops due since g.dropAt. Returns how many were granted. */
export function supplyDrops(g: Wallet & { dropAt?: number }, b: Bag, now: number): number {
  if (!g.dropAt || now < g.dropAt) { g.dropAt = now; return 0; }
  const n = Math.min(DROP_MAX, Math.floor((now - g.dropAt) / DROP_EVERY));
  if (n < 1) return 0;
  g.dropAt += n * DROP_EVERY;
  if (now - g.dropAt > DROP_EVERY) g.dropAt = now; // beyond the cap: start counting again from now
  g.gems += DROP.gems * n;
  addBox(b, 'street', DROP.street * n);
  addItem(b, 'id', DROP.id * n);
  return n;
}
