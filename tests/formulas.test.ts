import { describe, it, expect } from 'vitest';
import * as F from '../src/game/formulas';

// Expected values come from README.md (Kernsysteme) and docs/Ende-Easter-Egg.md of the handoff.
describe('formulas', () => {
  it('cities split at floors 40 and 80', () => {
    expect([1, 40, 41, 80, 81, 120].map(F.cityOf)).toEqual([0, 0, 1, 1, 2, 2]);
  });
  it('runs per floor: 5 + floor((F-1)/3)', () => {
    expect(F.runsFor(1)).toBe(5);
    expect(F.runsFor(4)).toBe(6);
    expect(F.runsFor(120)).toBe(44); // 44 runs on the top floor, as in Flow-Analyse
  });
  it('health and cash factors', () => {
    expect(F.HPF(1)).toBe(1);
    expect(F.HPF(41)).toBeCloseTo(Math.pow(1.12, 40) * 3, 6);
    expect(F.CAF(81)).toBeCloseTo(Math.pow(1.11, 80) * 2.7 * 2.7, 4);
  });
  it('bosses 1-3 have fixed health 1,500 / 4,000 / 9,000', () => {
    expect([1, 2, 3].map(F.bossMax)).toEqual([1500, 4000, 9000]);
  });
  it('boss 4+ health = 7200 * HPF(F) * city factor', () => {
    expect(F.bossMax(4)).toBe(Math.round(7200 * F.HPF(14)));
    expect(F.bossMax(15)).toBe(Math.round(7200 * 0.3 * F.HPF(50)));
    expect(F.bossMax(36)).toBe(Math.round(7200 * 0.1 * F.HPF(120)));
  });
  it('heist floor is ceil(L*10/3)', () => {
    expect(F.bossFloor(1)).toBe(4);
    expect(F.bossFloor(36)).toBe(120);
  });
  it('intel over all 36 bosses (prototype values)', () => {
    expect(F.intelNeed(1)).toBe(0);
    let sum = 0; for (let L = 1; L <= 36; L++) sum += F.intelNeed(L);
    // NOTE: the README says 27,600 in total and at least 128 days. The prototype formula spreads
    // 27,600 over 35 pause slots but bosses 2-36 only use the first 35 of 36 slots, so the bosses
    // need 26,412 intel = about 123 days at 216 per day. Open question for the design team.
    expect(sum).toBe(26412);
    expect(Math.ceil(sum / F.INTEL_CAP)).toBe(123);
  });
  it('boss pauses are capped at 60 minutes', () => {
    expect(Math.max(...F.BCD)).toBe(60);
    expect(F.BCD.length).toBe(36);
  });
  it('random gaps stay within 40-220 % of the mean', () => {
    expect(F.nextGap(600, () => 0)).toBe(240);
    expect(F.nextGap(600, () => 0.999999)).toBe(1320);
  });
  it('the Kingpin ledger decrypts with key TONY', () => {
    expect(F.LEDGER.length).toBe(36);
    expect(F.vigenereDecrypt(F.LEDGER, 'TONY')).toBe('THEHARBORHASANEWKINGASKLOUFORTHERING');
  });
  it('money and number formatting', () => {
    expect(F.money(999)).toBe('$999');
    expect(F.money(12345)).toBe('$12.3K');
    expect(F.money(2400000)).toBe('$2.40M');
    expect(F.money(3.5e12)).toBe('$3.50T');
    // Past trillions: suffixes, never raw digits or "Infinity".
    expect(F.money(1.4e23)).toBe('$140.00Sx');
    expect(F.money(2e15)).toBe('$2.00Qa');
    expect(F.money(999.999e12)).toBe('$1.00Qa');
    expect(F.money(5e60)).toBe('$5.00e60');
    expect(F.money(Infinity)).toBe('$∞');
    expect(F.num(3.2e13)).toBe('32.0T');
    expect(F.num(1240)).toBe('1,240');
  });
});
