// Core formulas of the game, taken 1:1 from the prototype (Game.dc.html, v0.4) and the
// README (Kernsysteme). Kept free of game state so they can be tested on their own.
// F = floor, s = city (0: floors 1-40, 1: 41-80, 2: 81-120), L = boss level.

/** City of a floor: 0 Harborside, 1 Uptown, 2 Skyline. */
export function cityOf(f: number): number { return f <= 40 ? 0 : f <= 80 ? 1 : 2; }

/** Index of the first loot type on a floor (two types per floor: idx and idx+1). */
export function lootIdx(f: number): number { return cityOf(f) * 16 + Math.min(14, Math.floor(((f - 1) % 40) * 15 / 40)); }

/** Health factor: 1.12^(F-1) * 3^s */
export function HPF(f: number): number { return Math.pow(1.12, f - 1) * Math.pow(3, cityOf(f)); }

/** Cash factor: 1.11^(F-1) * 2.7^s */
export function CAF(f: number): number { return Math.pow(1.11, f - 1) * Math.pow(2.7, cityOf(f)); }

/** Floor a boss's heist plan asks for: ceil(L*10/3) */
export function bossFloor(L: number): number { return Math.ceil(L * 10 / 3); }

/** Boss health. Bosses 1-3 fixed, after that 7200 * 1.12^(F-1) * 3^s * [1, .3, .1][s]. */
export function bossMax(L: number): number {
  const f = bossFloor(L);
  return L <= 3 ? [1500, 4000, 9000][L - 1] : Math.round(7200 * [1, 0.3, 0.1][cityOf(f)] * HPF(f));
}

/** Cash for beating a boss: the value of 4 floors. */
export function bossCash(L: number): number {
  const f = bossFloor(L);
  return Math.round(4 * 0.9 * 40 * CAF(f) * 18 * (5 + Math.floor((f - 1) / 3)));
}

/** Runs per floor: 5 + floor((F-1)/3) */
export function runsFor(f: number): number { return 5 + Math.floor((f - 1) / 3); }

/** First floor where loot type j drops. */
export function firstFloor(j: number): number {
  const c = Math.floor(j / 16), k = j % 16;
  return c * 40 + (k <= 1 ? 1 : Math.ceil((k - 1) * 40 / 15) + 1);
}

/** Price Lou pays for one piece of loot type j. */
export function lootPrice(j: number): number { return Math.max(1, Math.round(0.3 * 0.9 * 40 * CAF(firstFloor(j)))); }

/** Random gap with the given mean, exponential, clamped to 40-220 % of the mean. */
export function nextGap(mean: number, rnd: () => number = Math.random): number {
  return Math.min(2.2 * mean, Math.max(0.4 * mean, -Math.log(1 - rnd()) * mean));
}

/** Ledger pages (one letter per boss), Vigenère with key TONY. */
export const LEDGER = 'MVRFTFOMKVNQTBRUDWAETGXJHISMKHUCKWAE';

/** Boss pauses in minutes as designed first; the game caps each at 60 min (BCD). */
export const BCD_OLD: number[] = [5, 15, 60, 120, 240, 480, 720, 1440, 2880, 4320, 5760, 7200]
  .concat(Array(12).fill(7920), Array(12).fill(10800));
export const BCD: number[] = BCD_OLD.map((m) => Math.min(60, m));
/** Total intel over the whole game, and the daily cap (incl. purchases). */
export const INTEL_T = 27600;
export const INTEL_CAP = 216;
export const BCD_SUM = BCD_OLD.reduce((a, b) => a + b, 0);
/** Intel a boss needs, spread over the bosses like the original pauses. */
export function intelNeed(L: number): number {
  return L <= 1 ? 0 : Math.max(5, Math.round(INTEL_T * BCD_OLD[L - 2] / BCD_SUM));
}

/** Decrypts a Vigenère text (A-Z only) with the given key. */
export function vigenereDecrypt(cipher: string, key: string): string {
  let out = '';
  for (let i = 0; i < cipher.length; i++) {
    const c = cipher.charCodeAt(i) - 65, k = key.charCodeAt(i % key.length) - 65;
    out += String.fromCharCode(((c - k + 26) % 26) + 65);
  }
  return out;
}

/** Cash as shown in the game: $1,234 · $12.3K · $1.23M · $1.23B · $1.23T · $1.23Qa … */
// Short scale suffixes past trillions; anything bigger (or not finite) never prints raw digits.
const BIG = ['T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];
function bigSuffix(n: number, digits: number): string | null {
  if (!isFinite(n)) return '∞';
  if (n < 1e12) return null;
  const i = Math.floor(Math.log10(n) / 3) - 4; // 0 → T (1e12)
  if (i < BIG.length) {
    let v = n / Math.pow(10, 12 + 3 * i);
    if (v >= 999.995 && i + 1 < BIG.length) return (v / 1000).toFixed(digits) + BIG[i + 1];
    return v.toFixed(digits) + BIG[i];
  }
  return n.toExponential(2).replace('e+', 'e');
}

export function money(n: number): string {
  n = Math.floor(n);
  const big = bigSuffix(n, 2);
  if (big) return '$' + big;
  if (n >= 1e9) return '$' + (n / 1e9).toFixed(2) + 'B';
  if (n >= 1e6) return '$' + (n / 1e6).toFixed(2) + 'M';
  if (n >= 1e4) return '$' + (n / 1e3).toFixed(1) + 'K';
  return '$' + n.toLocaleString('en-US');
}

/** Counts as shown in the game: 1,234 · 12.3K · 1.2M · 1.2B */
export function num(n: number): string {
  n = Math.floor(n);
  const big = bigSuffix(n, 1);
  if (big) return big;
  // PORT: added B (billions) for very large counts.
  if (n >= 1e9) return (n / 1e9).toFixed(1) + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M';
  if (n >= 1e4) return (n / 1e3).toFixed(1) + 'K';
  return n.toLocaleString('en-US');
}
