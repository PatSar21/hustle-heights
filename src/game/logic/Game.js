// Game logic for Game, taken from Game.dc.html (design handoff v0.4).
// Reference for all formulas. Changes against the prototype are marked with "PORT:".
/* eslint-disable */
// @ts-nocheck
import React from 'react';
import { DCLogic } from '../../runtime/dc';
import { cityOf, lootIdx, HPF, CAF, bossMax, LEDGER, bossCash, firstFloor, nextGap, lootPrice, BCD_OLD, BCD, INTEL_T, INTEL_CAP, BCD_SUM, intelNeed, money, num } from '../formulas';
import { vibrate, mirrorSave, removeMirroredSave, isNative } from '../../platform/native';
import { Capacitor } from '@capacitor/core';
var STORE_NAME = Capacitor.getPlatform() === 'android' ? 'Google Play Store' : 'App Store'; // PORT
import { initStore, storeAvailable, buy as buyIap, restore as restoreIap } from '../../platform/store';
import { freshState, load as loadSave, save as writeSave, wipe as wipeSave } from '../save';
import { now as clockNow } from '../../platform/clock';
import { serverConfigured, serverOnline, serverHello, pushSave, boardTop, setBoard, claimRing, setHall, deleteAccount, verifyPurchase } from '../../platform/server';
import { ensureBag, active as bagOn, tick as bagTick, addItem, addBox, openBox, supplyDrops } from '../bag';

var W = 130, H = 168, SC = 3;
var TIERS = ['trash', 'box', 'news', 'register', 'fish', 'crate', 'barrel', 'tools', 'chips', 'slot', 'atm', 'cart', 'safe', 'art', 'gold', 'diamond', 'bag', 'perfume', 'sneakers', 'handbag', 'watch', 'jewelbox', 'rings', 'necklace', 'coinbag', 'deposit', 'bonds', 'drawer', 'vase', 'statue', 'painting', 'crown', 'briefcase', 'laptop', 'certs', 'card', 'server', 'pallet', 'wallet', 'goldpallet', 'luggage', 'champagne', 'engine', 'furcoat', 'chandelier', 'piano', 'platinum', 'pinkdiamond'];
var RC_CITY = 0;
function limg(k) { return TIERS.indexOf(k) >= 0 ? 'art/px/loot/' + k + '.png' : url(k, 2); }
var BART = ['art/px/boss-01-tony.png', 'art/px/boss-02-grieco.png', 'art/px/boss-03-quinn.png', 'art/px/boss-04-rust.png', 'art/px/boss-sal.png', 'art/px/boss-06-twins.png', 'art/px/boss-07-luck.png', 'art/px/boss-08-ledger.png', 'art/px/boss-09-sid.png', 'art/px/boss-10-chairman.png', 'art/px/boss-11-nina.png', 'art/px/boss-12-mayor.png', 'art/px/boss-13-morty.png', 'art/px/boss-14-gloria.png', 'art/px/boss-15-dan.png', 'art/px/boss-16-jeweler.png', 'art/px/boss-17-boyd.png', 'art/px/boss-18-irene.png', 'art/px/boss-19-auditor.png', 'art/px/boss-20-viktor.png', 'art/px/boss-21-clay.png', 'art/px/boss-22-mona.png', 'art/px/boss-23-collector.png', 'art/px/boss-24-kane.png', 'art/px/boss-25-ben.png', 'art/px/boss-26-wolf.png', 'art/px/boss-27-broker.png', 'art/px/boss-28-petra.png', 'art/px/boss-29-jules.png', 'art/px/boss-30-baron.png', 'art/px/boss-31-paige.png', 'art/px/boss-32-heiress.png', 'art/px/boss-33-steel.png', 'art/px/boss-34-architect.png', 'art/px/boss-35-consigliere.png', 'art/px/boss-36-kingpin.png'];
function ringCode() { var s = 0, id = 'player-0001'; for (var i = 0; i < id.length; i++) s = (s * 31 + id.charCodeAt(i)) >>> 0; var a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', o = ''; for (var k = 0; k < 8; k++) { o += a[s % a.length]; s = Math.floor(s / a.length) + k * 7919; } return 'HBR-' + o.slice(0, 4) + '-' + o.slice(4); }
var INFO = {
  bag: { n: 'Shopping bag', c: '#e8dcc0' }, perfume: { n: 'Perfume', c: '#ff8fc4' }, sneakers: { n: 'Sneaker box', c: '#d94a3a' }, handbag: { n: 'Designer bag', c: '#8a5a2e' },
  watch: { n: 'Gold watch', c: '#ffc23d' }, jewelbox: { n: 'Jewel box', c: '#c43c4c' }, rings: { n: 'Ring tray', c: '#d9b382' }, necklace: { n: 'Necklace', c: '#6fd3ff' },
  coinbag: { n: 'Coin sack', c: '#a0683e' }, deposit: { n: 'Deposit box', c: '#9a9aa6' }, bonds: { n: 'Bond stack', c: '#5be37a' }, drawer: { n: 'Gold drawer', c: '#e0b030' },
  vase: { n: 'Ming vase', c: '#4c8dff' }, statue: { n: 'Marble bust', c: '#e8e4dc' }, painting: { n: 'Art crate', c: '#a0683e' }, crown: { n: 'Royal crown', c: '#ffd36a' },
  briefcase: { n: 'Briefcase', c: '#8a5a2e' }, laptop: { n: 'Laptop', c: '#9a9aa6' }, certs: { n: 'Stock papers', c: '#e8dcc0' }, card: { n: 'Black card', c: '#3a3047' },
  server: { n: 'Server rack', c: '#4c8dff' }, pallet: { n: 'Cash pallet', c: '#5be37a' }, wallet: { n: 'Fat wallet', c: '#c4c2cc' }, goldpallet: { n: 'Gold pallet', c: '#ffc23d' },
  luggage: { n: 'Hard-shell case', c: '#8a5a2e' }, champagne: { n: 'Champagne', c: '#2c8a45' }, engine: { n: 'Jet turbine', c: '#9a9aa6' }, furcoat: { n: 'Fur coat', c: '#d9b382' },
  chandelier: { n: 'Chandelier', c: '#ffd36a' }, piano: { n: 'Gold piano', c: '#ffc23d' }, platinum: { n: 'Platinum', c: '#e0dbe8' }, pinkdiamond: { n: 'Pink diamond', c: '#ff5fa8' },
  trash: { n: 'Trash bag', c: '#5e7064' }, box: { n: 'Cardboard box', c: '#b88a58' }, news: { n: 'Newspapers', c: '#ece4d0' }, register: { n: 'Cash register', c: '#c4c2cc' },
  fish: { n: 'Fish crate', c: '#9ac0d8' }, crate: { n: 'Cargo crate', c: '#a0683e' }, barrel: { n: 'Oil drum', c: '#b03a2e' }, tools: { n: 'Toolbox', c: '#e06a2a' },
  chips: { n: 'Casino chips', c: '#ff4d4d' }, slot: { n: 'Slot machine', c: '#c43c3c' }, atm: { n: 'ATM', c: '#3a6fd6' }, cart: { n: 'Cash cart', c: '#5be37a' },
  safe: { n: 'Safe', c: '#8a6fb8' }, art: { n: 'Painting', c: '#ffc23d' }, gold: { n: 'Gold bars', c: '#ffc23d' }, diamond: { n: 'Diamond', c: '#6fd3ff' },
  duffel: { n: 'Duffel bag', c: '#5be37a' }
};
var RECIPES = [
  { k: 'dmg', t: 0, n: 'CROWBAR DAMAGE', m: [[0, 30], [1, 15]], eff: function (l) { return '×' + Math.pow(1.08, l).toFixed(2) + ' crowbar damage'; }, step: '×1.08 per level' },
  { k: 'spd', t: 0, n: 'SWING SPEED', m: [[1, 30], [2, 15]], eff: function (l) { return '+' + l * 5 + '% hits per second'; }, step: '+5% per level' },
  { k: 'tools', t: 0, n: 'CREW TOOLS', m: [[0, 30], [2, 15]], eff: function (l) { return '×' + Math.pow(1.06, l).toFixed(2) + ' crew damage'; }, step: '×1.06 per level' },
  { k: 'boots', t: 0, n: 'CREW BOOTS', m: [[2, 30], [3, 15]], eff: function (l) { return '+' + l * 4 + '% crew walk and swing'; }, step: '+4% per level' },
  { k: 'cash', t: 0, n: 'STICKY FINGERS', m: [[0, 25], [3, 12], [4, 6]], eff: function (l) { return '+' + l * 4 + '% cash from every break'; }, step: '+4% per level' },
  { k: 'grip', t: 0, n: 'LUCKY GLOVE', m: [[1, 25], [4, 12], [5, 6]], eff: function (l) { return '+' + l + '% crit chance'; }, step: '+1% per level', max: 20 },
  { k: 'fire', t: 1, n: 'FIRECRACKER POWDER', m: [[4, 30], [6, 15]], eff: function (l) { return '+' + l * 20 + '% blast, ' + (1 + Math.floor(l / 3)) + ' extra charges'; }, step: '+20% per level' },
  { k: 'nose', t: 1, n: 'GOLDEN NOSE', m: [[5, 30], [7, 15]], eff: function (l) { return '+' + (l * 0.5).toFixed(1) + '% Golden Floor chance'; }, step: '+0.5% per level', max: 30 },
  { k: 'bag', t: 1, n: 'DEEP POCKETS', m: [[6, 25], [7, 12], [8, 6]], eff: function (l) { return Math.min(100, l * 5) + '% chance for double loot'; }, step: '+5% per level', max: 20 },
  { k: 'drill', t: 1, n: 'VAULT DRILL', m: [[7, 30], [9, 15]], eff: function (l) { return '×' + Math.pow(1.06, l).toFixed(2) + ' damage on vaults'; }, step: '×1.06 per level' },
  { k: 'lamp', t: 1, n: 'NIGHT LANTERN', m: [[6, 25], [8, 12], [10, 6]], eff: function (l) { return '+' + l * 5 + '% cash while away'; }, step: '+5% per level' },
  { k: 'clock', t: 1, n: 'STOPWATCH', m: [[9, 30], [10, 15]], eff: function (l) { return '+' + l + ' sec on every heist'; }, step: '+1 sec per level', max: 20 },
  { k: 'sledge', t: 2, n: 'SLEDGE HEAD', m: [[10, 25], [11, 12], [12, 6]], eff: function (l) { return '+' + l * 10 + '% damage on big blocks'; }, step: '+10% per level' },
  { k: 'chem', t: 2, n: 'CREW CHEMISTRY', m: [[11, 25], [12, 12], [13, 6]], eff: function (l) { return '×' + Math.pow(1.05, l).toFixed(2) + ' crew damage'; }, step: '×1.05 per level' },
  { k: 'magnet', t: 2, n: 'SHARD MAGNET', m: [[12, 30], [13, 15]], eff: function (l) { return 'Rep Shards ' + l * 4 + '% more often'; }, step: '+4% per level' },
  { k: 'map', t: 2, n: 'STREET MAP', m: [[11, 30], [14, 15]], eff: function (l) { return 'Lucky finds ' + l * 5 + '% more often'; }, step: '+5% per level' },
  { k: 'book', t: 2, n: 'LITTLE BLACK BOOK', m: [[13, 25], [14, 12], [15, 6]], eff: function (l) { return '+' + l * 5 + '% hustler XP'; }, step: '+5% per level' },
  { k: 'kit', t: 2, n: "KINGPIN'S KIT", m: [[12, 20], [13, 10], [14, 6], [15, 4]], eff: function (l) { return '×' + Math.pow(1.03, l).toFixed(2) + ' crowbar, crew and cash'; }, step: '×1.03 per level' }
];
var RTIER = [['STREET GEAR', 'Two or three kinds of early loot'], ['PRO GEAR', 'Mid-district loot, sharper tools'], ['MASTER WORK', 'Rare loot, up to four kinds']];
function crL(g, k) { return (g.cr && g.cr[k]) || 0; }
function recipeCost(r, l) { var sh = Math.floor(l / 4), base = RC_CITY * 16, out = []; r.m.forEach(function (m) { var k = TIERS[base + Math.min(15, m[0] + sh)], a = Math.round(m[1] * Math.pow(1.3, l)), ex = out.find(function (o) { return o[0] === k; }); if (ex) ex[1] += a; else out.push([k, a]); }); return out; }
function recipeUnl(r, g) { var top = 0; r.m.forEach(function (m) { top = Math.max(top, m[0]); }); var j = RC_CITY * 16 + top; return g.bossLv > 1 && RC_CITY > 0 || (g.goods[TIERS[j]] || 0) > 0 || firstFloor(j) <= g.maxFloor; }
function recipeMaxed(r, g) { return r.max != null && crL(g, r.k) >= r.max; }
var DIST = [
  { id: 'alley', name: 'THE ALLEY', from: 1, to: 10, need: 0, acc: '#ffb43a', sw: '#2b2633' },
  { id: 'docks', name: 'THE DOCKS', from: 11, to: 20, need: 2, acc: '#e0b030', sw: '#3d3e46' },
  { id: 'casino', name: 'CASINO VAULT', from: 21, to: 30, need: 4, acc: '#ffc23d', sw: '#4a1426' },
  { id: 'rooftop', name: 'ROOFTOPS', from: 31, to: 40, need: 7, acc: '#ff5fa8', sw: '#1f2532' },
  { id: 'mall', name: 'UPTOWN · THE MALL', from: 41, to: 50, need: 12, acc: '#6fd3ff', sw: '#1a2a40' },
  { id: 'diamond', name: 'UPTOWN · DIAMOND ROW', from: 51, to: 60, need: 15, acc: '#e0dbe8', sw: '#2a2533' },
  { id: 'bank', name: 'UPTOWN · FIRST BANK', from: 61, to: 70, need: 18, acc: '#5be37a', sw: '#1a2a1e' },
  { id: 'museum', name: 'UPTOWN · THE MUSEUM', from: 71, to: 80, need: 21, acc: '#e0b030', sw: '#3a2418' },
  { id: 'exchange', name: 'SKYLINE · THE EXCHANGE', from: 81, to: 90, need: 24, acc: '#4c8dff', sw: '#161e30' },
  { id: 'airfield', name: 'SKYLINE · AIRFIELD', from: 91, to: 100, need: 27, acc: '#c4c2cc', sw: '#1f2532' },
  { id: 'penthouse', name: 'SKYLINE · PENTHOUSE', from: 101, to: 110, need: 30, acc: '#ff8fc4', sw: '#2a1622' },
  { id: 'spire', name: 'SKYLINE · THE SPIRE', from: 111, to: 120, need: 33, acc: '#ffd36a', sw: '#1a1205' }
];
var START = { alley: 6, docks: 12, casino: 24, rooftop: 33, mall: 44, diamond: 54, bank: 64, museum: 74, exchange: 84, airfield: 94, penthouse: 104, spire: 114 };
var CREW = [
  { id: 'vinnie', n: 'VINNIE', role: 'MUSCLE', col: '#6b3fa0', hat: '#2a2333', band: '#ffb43a', bg: '#241a33' },
  { id: 'dee', n: 'DEE', role: 'LOOKOUT', col: '#2c8a45', hat: '#1f3a2a', band: '#5be37a', bg: '#16261c' },
  { id: 'rosa', n: 'ROSA', role: 'BAGMAN', col: '#c43c7c', hat: '#3a1a2a', band: '#ff8fc4', bg: '#2a1622' },
  { id: 'kenji', n: 'KENJI', role: 'FIXER', col: '#3a6fd6', hat: '#1a2440', band: '#6fd3ff', bg: '#161e30' },
  // PORT: fifth crew member (5th Crew Slot, Boss 6 reward). Not in the handoff; placeholder name and colours.
  { id: 'juno', n: 'JUNO', role: 'DRIVER', col: '#d6602a', hat: '#5a1e12', band: '#ff8a2b', bg: '#2a1810' }
];
var CREW_JOIN = ['at floor 3', 'after Boss 1', 'after Boss 2', 'after Boss 4', 'after Boss 6'];
var SPR = {
  box: { p: { k: '#120e18', H: '#f0d2a0', T: '#d9b382', s: '#b8905e', t: '#e6dfc6', u: '#b0a888', B: '#b88a58', b: '#94683e', d: '#6e4a2a', L: '#f2e9d8', l: '#6b6178' }, m: [
    '..................', '..................', '..kkkkkkkkkkkkkk..', '.kHHHHHHttHHHHHHk.', '.kTTTTTTttTTTTTTk.', '.kTTTTTTttTTTTTsk.', '.kssssssuussssssk.', '.kBBBBBBttBBBBBbk.', '.kBBBBBBttBBBBBbk.', '.kBBBBBBuuBBBBBbk.', '.kBLLLLBBBBBBBBbk.', '.kBLllLBBBBBBBBbk.', '.kBLLLLBBBBBBBBbk.', '.kBBBBBBBBBBBBBbk.', '.kddddddddddddddk.', '..kkkkkkkkkkkkkk..'] },
  register: { p: { k: '#120e18', G: '#b8ffd0', g: '#3aa05a', M: '#d6d4de', W: '#f4f2f8', m: '#9a98a6', p: '#3a3047', R: '#ff6b6b', D: '#8a8898', d: '#5a5868', y: '#ffc23d' }, m: [
    '..................', '.....kkkkkkkk.....', '.....kGGGGGGk.....', '.....kGgGgggk.....', '.....kkkkkkkk.....', '.......kmk........', '..kkkkkkkkkkkkkk..', '.kWWWWWWWWWWWWWWk.', '.kMMpMMpMMpMMRRMk.', '.kMMMMMMMMMMMMMmk.', '.kMMpMMpMMpMMMMmk.', '.kmmmmmmmmmmmmmmk.', '.kkkkkkkkkkkkkkkk.', '.kDDDDDDDDDDDDDdk.', '.kDDDDDyyyyDDDDdk.', '.kDDDDDDDDDDDDDdk.', '.kddddddddddddddk.', '..kkkkkkkkkkkkkk..'] },
  crate: { p: { k: '#120e18', L: '#f0c088', l: '#d09a62', c: '#8a5a34', N: '#8a8ea0', W: '#b0764a', d: '#6a4228', w: '#8a5a34', s: '#4a2e1c' }, m: [
    '..................', '..kkkkkkkkkkkkkk..', '.kLLLLLLLLLLLLLLk.', '.kLllllllllllllLk.', '.kLllllllllllllLk.', '.kcccccccccccccck.', '.kNWWWWWWWWWWWWNk.', '.kWdWWWWWWWWWWdwk.', '.kWWdWWWWWWWWdWwk.', '.kWWWdWWWWWWdWWwk.', '.kssssssssssssssk.', '.kWWWWdWWWWdWWWwk.', '.kWWWWWdWWdWWWWwk.', '.kWWWWWWddWWWWWwk.', '.kNWWWWWWWWWWWWNk.', '.kddddddddddddddk.', '..kkkkkkkkkkkkkk..'] },
  atm: { p: { k: '#120e18', H: '#6fa0ff', A: '#3a6fd6', a: '#24408a', S: '#6fd3ff', s: '#bdeeff', w: '#e8dcc0', g: '#5be37a' }, m: [
    '....kkkkkkkkkk....', '...kHHHHHHHHHHk...', '...kAkkkkkkkkAk...', '...kAkSSSSSSkAk...', '...kAkSsSSsSkAk...', '...kAkSSSSSSkAk...', '...kAkSsssSSkAk...', '...kAkkkkkkkkAk...', '...kAAAAAAAAAak...', '...kAwAwAwAAAak...', '...kAwAwAwAgAak...', '...kAAAAAAAAAak...', '...kAAkkkkkkAak...', '...kAAAAAAAAAak...', '...kaaaaaaaaaak...', '...kkkkkkkkkkkk...'] },
  safe: { p: { k: '#120e18', H: '#b89ae0', P: '#8a6fb8', p: '#5a4a80', v: '#6b5a8a', V: '#574878', c: '#c99bff', C: '#f0e0ff', h: '#e0dbe8', Q: '#3a3047' }, m: [
    '.kkkkkkkkkkkkkkkk.', '.kHHHHHHHHHHHHHPk.', '.kPPPPPPPPPPPPPpk.', '.kPvvvvvvvvvvvPpk.', '.kPvVVVVVVVVVvPpk.', '.kPvVVkkkkkVVvhpk.', '.kPvVkccCcckVvhpk.', '.kPvVkcCkCckVvPpk.', '.kPvVkccCcckVvhpk.', '.kPvVVkkkkkVVvhpk.', '.kPvVVVVVVVVVvPpk.', '.kPvvvvvvvvvvvPpk.', '.kPPPPPPPPPPPPPpk.', '.kppppppppppppppk.', '.kkkkkkkkkkkkkkkk.', '..kQk.......kQk...'] },
  gold: { p: { k: '#120e18', W: '#fff4d6', Y: '#ffc23d', O: '#c4881a', w: '#ffffff' }, m: [
    '..................', '............w.....', '...........wWw....', '............w.....', '.....kkkkkkkk.....', '....kWWWYYYYYk....', '....kYYYYYYYOk....', '....kOOOOOOOOk....', '..kkkkkkkkkkkkkk..', '.kWWWYYYkWWWYYYOk.', '.kYYYYYYkYYYYYYOk.', '.kOOOOOOkOOOOOOOk.', '.kkkkkkkkkkkkkkkk.'] },
  duffel: { p: { k: '#120e18', H: '#5be37a', N: '#2c8a45', n: '#1f5e30', z: '#d6d4de', $: '#b8ffd0' }, m: [
    '..................', '..................', '.......kkkk.......', '......k....k......', '......k....k......', '..kkkkkkkkkkkkkk..', '.kHHHHHHHHHHHHHHk.', 'kNNnNNNNNNNNNnNNNk', 'kNNnNzzzzzzzNnNNnk', 'kNNnNNNNNNNNNnNNnk', 'kNNnNNN$$$NNNnNNnk', 'kNNnNNN$$$NNNnNNnk', 'kNNnNNNNNNNNNnNNnk', '.knnnnnnnnnnnnnnk.', '..kkkkkkkkkkkkkk..'] },
  fire: { p: { k: '#120e18', Y: '#ffc23d', R: '#ff4d4d', r: '#b02a2a', z: '#ffb0a0', y: '#ffe08a', W: '#ffffff' }, m: [
    '.......y........', '......yWy.......', '.......y.y......', '........k.......', '.......k........', '.....kkkkkk.....', '....kYYYYYYk....', '....kRzRRRrk....', '....kRzRRRrk....', '....kYYYYYYk....', '....kRzRRRrk....', '....kRzRRRrk....', '....kRzRRRrk....', '....kYYYYYYk....', '.....kkkkkk.....', '................'] },
  grab: { p: { k: '#120e18', G: '#5be37a', g: '#2c8a45', $: '#b8ffd0', H: '#8fe0a4', b: '#ff4d4d' }, m: [
    '................', '................', '................', '..kkkkkkkkkkkk..', '.kGGGbGGGGGGGGk.', '.kGgGbGkkGGGgGk.', '.kGGGbk$$kGGGGk.', '.kGgGbGkkGGGgGk.', '.kGGGbGGGGGGGGk.', '.kkkkbkkkkkkkkk.', '.kHHHbHHHHHHHHk.', '.kkkkbkkkkkkkkk.', '.kHHHbHHHHHHHHk.', '.kkkkkkkkkkkkkk.', '................', '................'] },
  pick: { p: { k: '#120e18', Y: '#ffc23d', O: '#c4881a', M: '#d6d4de', m: '#9a98a6' }, m: [
    '................', '................', '...kkkk.........', '..kYYYYk........', '.kYk..kYk.......', '.kYk..kYkkkkkkk.', '.kYk..kYMMMMMMk.', '..kYYYYkkkkkkMk.', '...kOOk.....kk..', '...kkkk.kkkkkkk.', '........kmmmmmk.', '........kkkkmmk.', '...........kkk..', '................', '................', '................'] },
  crowbar: { p: { k: '#120e18', M: '#d6d4de', m: '#9a98a6', R: '#ff4d4d' }, m: [
    '......kkk.', '.....kMMk.', '.....kMkMk', '....kMm.k.', '...kMm....', '..kMm.....', '.kMm......', 'kMm.......', 'kRk.......', '.k........'] },
  sneaker: { p: { k: '#120e18', W: '#f2e9d8', B: '#4c8dff' }, m: [
    '..........', '..........', '...kkk....', '..kWWWk...', '..kWBWk...', '..kWWWkkk.', '.kWWWWWWWk', 'kBBBBBBBBk', 'kkkkkkkkkk', '..........'] },
  head: { p: { k: '#120e18', H: '#6b3fa0', S: '#d9a066', e: '#1a1622', b: '#ffb43a' }, m: [
    '..........', '...kkkk...', '..kHHHHk..', '..kbbbbk..', 'kkHHHHHHkk', '.kkkkkkkk.', '..kSSSSk..', '..kSeSek..', '..kSSSSk..', '...kkkk...'] },
  vault: { p: { k: '#120e18', M: '#8a90a0', m: '#5a6070', Y: '#ffc23d' }, m: [
    '..kkkkkk..', '.kMMMMMMk.', 'kMmmmmmmMk', 'kMmkkkkmMk', 'kMmkYYkmMk', 'kMmkYYkmMk', 'kMmkkkkmMk', 'kMmmmmmmMk', '.kMMMMMMk.', '..kkkkkk..'] }
};
var SKIN = { s: '#e0a86e', S: '#b87a48', e: '#1a1622', w: '#f2e9d8', k: '#120e18', T: '#2a2333', o: '#3a2420' };
var CHARS = {
  vinnie: { p: { s: '#7a4a2c', S: '#5a341e', h: '#3a3047', b: '#ffb43a', c: '#6b3fa0', C: '#4a2a72', x: '#ffb43a', m: '#5a4a48' }, m: ['...kkkkkk...','..khhhhhhk..','..kbbbbbbk..','kkkkkkkkkkkk','..kSsssesk..','..kSssssssk.','..kSmmmmSk..','...kkSSkk...','.kLccwwccCk.','kLLccwxccCCk','kLcccwxcccCk','kLccckxkccCk','kLcccxxcccCk','kLcccccccCCk','kSkTTTbTTkSk','.kkTTTTTTkk.'] },
  dee: { p: { s: '#b87c4e', S: '#8e5a34', c: '#2c8a45', C: '#1f5e30', x: '#3a3047' }, m: ['...kkkkkk...','..kccccccck.','.kLccccccCk.','.kLckkkkkcCk','.kLkSsssekCk','.kckSsssssk.','.kckSSsSSk..','.kcckSSkkk..','.kLcccwwccCk','kLccccwcwcCk','kLcccccccCCk','kLcxxxxxxcCk','kLcxkkkkxcCk','kLcccccccCCk','kSkTTTTTTkSk','.kkTTTTTTkk.'] },
  rosa: { p: { s: '#d9a06e', S: '#b07446', h: '#ff5fa8', c: '#c43c7c', C: '#8a2a58', r: '#b8306e', x: '#ffc23d', m: '#ff4d4d' }, m: ['...kkkkk....','..khhhhhkk..','.khhhhhhhhk.','.khhhhhhhhhk','.khSssssesk.','.khSssssssk.','.khrSSmSk...','..krkSSkk...','.kLccwwwcCk.','kLcccwwcccCk','kLcccccccCCk','kLkkkxkkkCCk','kLcccccccCCk','kLLccccccCCk','kSkcccccckSk','.kkTTTTTTkk.'] },
  kenji: { p: { s: '#f0c79a', S: '#c99a6c', r: '#1a1622', x: '#6fd3ff', c: '#3a6fd6', C: '#24408a', y: '#ffc23d' }, m: ['...kkkkkk...','..krrrrrrkk.','.krrrrrrrrrk','..krSsssssk.','..krkxxxxxk.','..kSssssssk.','..kSSsssSk..','...kkSSkkk..','.kLccwxwcCk.','kLLckwxwkcCk','kLcckwxwkcCk','kLccckxkccCk','kLcccccccCCk','kLcccccccyyk','kSkTTTTTTkSk','.kkTTTTTTkk.'] },
  juno: { p: { s: '#c98d5e', S: '#9a6440', r: '#5a1e12', x: '#ff8a2b', c: '#d6602a', C: '#8a3a1a', y: '#ffc23d' }, m: ['...kkkkkk...','..krrrrrrkk.','.krrrrrrrrrk','..krSsssssk.','..krkxxxxxk.','..kSssssssk.','..kSSsssSk..','...kkSSkkk..','.kLccwxwcCk.','kLLckwxwkcCk','kLcckwxwkcCk','kLccckxkccCk','kLcccccccCCk','kLcccccccyyk','kSkTTTTTTkSk','.kkTTTTTTkk.'] },
  lou: { p: { s: '#4e2c1a', S: '#36200f', e: '#f2e9d8', h: '#ff5fa8', b: '#ffc23d', c: '#7a2a4a', C: '#521a30', m: '#3a2420', y: '#ffc23d' }, m: ['...kkkkkk...','..khhhhhhk..','..kbbbbbbk..','.kkkkkkkkkk.','..kSssssek..','..kSsssssssk','..kSmmmmmk..','...kkSSkk...','.kLccyyccCk.','kLcccyycccCk','kLcwwwwwwcCk','kLcwwwwwwcCk','kLcwkkkkwcCk','kLcwwwwwwcCk','kSkTTTTTTkSk','.kkTTTTTTkk.'] },
  sal: { p: { s: '#f3cdb4', S: '#cf9e86', h: '#c4c2cc', b: '#ff4d4d', c: '#3a3047', C: '#2a2333', m: '#5a4a48', x: '#ffc23d' }, m: ['....kkkkkk....','...khhhhhhk...','...khhhhhhk...','...kbbbbbbk...','.kkkkkkkkkkkk.','...kSsesesk...','...kSssssssk..','...kSmmmmmSk..','....kkSSSkk...','.kLLccwwwccCk.','kLLccwwxwwccCk','kLccckwxwkccCk','kLcccckxkcccCk','kLcccccxccccCk','kLccccccccccCk','kLLcccccccxcCk','kSkkTTTTTTkkSk','..kkTTTTTTkk..'] }
};
var LEGS = [['..kTTkkTTk..','..kTTkkTTk..','..kTTkkTTk..','..kTTkkTTk..','..kookkoook.','..kkkkkkkkk.'], ['..kTTkkTTk..','.kTTk..kTTk.','.kTTk..kTTk.','kTTk....kTTk','kook....kook','kkkk....kkkk']];
function lt(hex, f) { var n = parseInt(hex.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255; r = Math.round(r + (255 - r) * f); g = Math.round(g + (255 - g) * f); b = Math.round(b + (255 - b) * f); return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); }
var CACHE = {}, URLS = {};
var OUTFITS = {
  street: { n: 'STREET', s: 'Basic', ab: 'No bonus', p: null, col: '#9a9aa6' },
  track: { n: 'TRACKSUIT', s: '+25% speed', ab: '+25% walk speed', p: { c: '#2a5ab0', C: '#1a3a80', h: '#1a3a80', b: '#f2e9d8', x: '#f2e9d8', r: '#1a3a80' }, col: '#4c8dff' },
  lock: { n: 'LOCKSMITH', s: '×3 safes', ab: '×3 damage on safes and gold', p: { c: '#c48a2a', C: '#8a5e1a', h: '#ffc23d', b: '#120e18', x: '#d6d4de', r: '#8a5e1a' }, col: '#ffc23d' },
  midas: { n: 'MIDAS SUIT', s: '+15% cash', ab: '+15% cash from their breaks', p: { c: '#ffc23d', C: '#c4881a', h: '#fff4d6', b: '#c4881a', x: '#ffffff', r: '#c4881a' }, col: '#ffd36a' },
  hood: { n: 'LOOKOUT', s: '+3% gold', ab: '+3% Golden Floor chance', p: { c: '#2c8a45', C: '#1f5e30', h: '#2c8a45', b: '#5be37a', x: '#5be37a', r: '#1f5e30' }, col: '#5be37a' },
  night: { n: 'NIGHT COAT', s: '2× offline', ab: 'Earns 2× while you are offline', p: { c: '#2a2236', C: '#120e18', h: '#120e18', b: '#a35cff', x: '#a35cff', r: '#120e18' }, col: '#a35cff', price: 300 },
  bomb: { n: 'BOMB SQUAD', s: 'Auto boom', ab: 'Lights a Firecracker every 40 s', p: { c: '#ff8a2b', C: '#b05a1a', h: '#ff8a2b', b: '#ffc23d', x: '#ffc23d', r: '#b05a1a' }, col: '#ff8a2b', boss: 9 }
};
var OORDER = ['street', 'track', 'lock', 'midas', 'hood', 'night', 'bomb'];
var SENSORS = [[121, 50], [121, 118], [9, 132]];
function cdFmt(m) { return m < 60 ? m + ' min' : m < 1440 ? m / 60 + ' h' : (m / 1440).toFixed(1).replace('.0', '') + ' days'; }
var BNAMES = ['LIL\' TONY', 'MAMA GRIECO', 'DOCK BOSS QUINN', 'CAPTAIN RUST', 'BIG SAL', 'THE TWINS', 'LADY LUCK', 'MR. LEDGER', 'SKYLINE SID', 'THE CHAIRMAN', 'NEON NINA', 'THE MAYOR', 'MALL COP MORTY', 'GLORIA GLITZ', 'DIAMOND DAN', 'THE JEWELER', 'BANKER BOYD', 'IRON IRENE', 'THE AUDITOR', 'VAULT VIKTOR', 'CURATOR CLAY', 'MADAME MONA', 'THE COLLECTOR', 'COMMISSIONER KANE', 'BULL MARKET BEN', 'THE WOLF', 'THE BROKER', 'PILOT PETRA', 'JET-SET JULES', 'BARON VON CASH', 'PENTHOUSE PAIGE', 'THE HEIRESS', 'SENATOR STEEL', 'THE ARCHITECT', 'THE CONSIGLIERE', 'THE KINGPIN'];
var ROAD_OLD = [[1, 'FIRECRACKER', 'Your first gadget'], [2, 'THE DOCKS', 'Floors 11–20'], [3, 'CASH GRAB', 'Second gadget'], [4, 'CASINO VAULT', 'Floors 21–30'], [5, 'LOCKPICK', 'Third gadget'], [6, '5TH CREW SLOT', 'One more pair of hands'], [7, 'ROOFTOPS', 'Floors 31–40'], [8, 'BOMB SQUAD OUTFIT', 'Crew light Firecrackers on their own'], [9, 'GOLDEN FLOOR ×4', 'Golden floors pay more'], [10, 'LAY LOW', 'Prestige: trade a run for Street Cred'], [12, 'UPTOWN', 'City 2 of 3: The Mall, floors 41–50'], [13, 'NEW LOOT', '16 Uptown loot types for Lou\'s bench'], [14, 'GADGET CHARGE', '+1 charge for every gadget'], [15, 'DIAMOND ROW', 'Floors 51–60'], [16, 'CREW PERK', 'Crew outfits +10% effect'], [17, 'OFFLINE +1 H', 'Crew works 9 hours while away'], [18, 'FIRST BANK', 'Floors 61–70'], [19, 'GOLDEN FLOOR ×5', 'Golden floors pay even more'], [20, 'AUTO-CRAFT', 'Lou crafts your cheapest recipe'], [21, 'THE MUSEUM', 'Floors 71–80'], [22, 'CARD ALBUM II', 'Uptown cards'], [23, 'OFFLINE +1 H', 'Crew works 10 hours while away'], [24, 'SKYLINE', 'City 3 of 3: The Exchange, floors 81–90'], [25, 'NEW LOOT', '16 Skyline loot types'], [26, 'LAY LOW +10%', 'More Street Cred per Lay Low'], [27, 'AIRFIELD', 'Floors 91–100'], [28, 'CREW PERK II', 'Crew outfits +20% effect'], [29, 'GOLDEN FLOOR ×6', 'Top golden floor bonus'], [30, 'PENTHOUSE', 'Floors 101–110'], [31, 'CARD ALBUM III', 'Skyline cards'], [32, 'BOSS TIMER +5 S', 'More time in every vault'], [33, 'THE SPIRE', 'Floors 111–120, the last district'], [34, 'MASTER CRAFT', 'All recipes one level cheaper'], [35, 'THE LAST DOOR', 'The Kingpin\'s vault opens'], [36, 'THE END', 'Credits, Kingpin title, gold frame']];
var ROAD = [[1, 'FIRECRACKER', 'Your first gadget'], [2, 'THE DOCKS', 'Floors 11–20'], [3, 'CASH GRAB', 'Second gadget'], [4, 'CASINO VAULT', 'Floors 21–30'], [5, 'LOCKPICK', 'Third gadget'], [6, '5TH CREW SLOT', 'One more pair of hands'], [7, 'ROOFTOPS', 'Floors 31–40'], [8, 'LAY LOW', 'Prestige: trade a run for Street Cred'], [9, 'BOMB SQUAD OUTFIT', 'Crew light Firecrackers on their own'], [10, 'GOLDEN FLOOR ×4', 'Golden floors pay more'], [11, 'CARDS', 'Collect a card for every loot and boss'], [12, 'UPTOWN', 'City 2 of 3: The Mall, floors 41–50'], [13, 'NEW LOOT', '16 Uptown loot types for Lou\'s bench'], [14, 'GADGET CHARGE', '+1 charge for every gadget'], [15, 'DIAMOND ROW', 'Floors 51–60'], [16, 'CREW PERK', 'Crew outfits +10% effect'], [17, 'OFFLINE +1 H', 'Crew works 9 hours while away'], [18, 'FIRST BANK', 'Floors 61–70'], [19, 'GOLDEN FLOOR ×5', 'Golden floors pay even more'], [20, 'AUTO-CRAFT', 'Lou crafts your cheapest recipe'], [21, 'THE MUSEUM', 'Floors 71–80'], [22, 'CARD ALBUM II', 'Uptown cards'], [23, 'OFFLINE +1 H', 'Crew works 10 hours while away'], [24, 'SKYLINE', 'City 3 of 3: The Exchange, floors 81–90'], [25, 'NEW LOOT', '16 Skyline loot types'], [26, 'LAY LOW +10%', 'More Street Cred per Lay Low'], [27, 'AIRFIELD', 'Floors 91–100'], [28, 'CREW PERK II', 'Crew outfits +20% effect'], [29, 'GOLDEN FLOOR ×6', 'Top golden floor bonus'], [30, 'PENTHOUSE', 'Floors 101–110'], [31, 'CARD ALBUM III', 'Skyline cards'], [32, 'BOSS TIMER +5 S', 'More time in every vault'], [33, 'THE SPIRE', 'Floors 111–120, the last district'], [34, 'MASTER CRAFT', 'All recipes one level cheaper'], [35, 'THE LAST DOOR', 'The Kingpin\'s vault opens'], [36, 'THE END', 'Credits, Kingpin title, gold frame']];
var RK = [
  { n: 'FASTEST FINISH', note: 'Days from first floor to The Kingpin (Boss 36). A star marks players with shop perks.', me: [0, 0, 0], mine: function () { return 'not yet'; },
    rows: [['dockrat', '142 d', 'dee', 'hood', '★ Founder'], ['NeonNina_ATL', '151 d', 'rosa', 'midas', 'no purchases'], ['backalley_kid', '158 d', 'vinnie', 'lock', 'no purchases'], ['MamaG', '163 d', 'rosa', 'night', '★ perks'], ['Sal_Fan_88', '170 d', 'kenji', 'bomb', 'no purchases'], ['luckylou', '176 d', 'dee', 'midas', 'no purchases'], ['crowbar.queen', '181 d', 'vinnie', 'track', 'no purchases'], ['Kenji2k', '188 d', 'kenji', 'lock', '★ perks']] },
  { n: 'PRESTIGE %', note: 'Total prestige bonus from Street Cred. All-time.', me: [21530, 14, 980], mine: function (g, c, cg) { return '+' + Math.round(g.cred * 1.5) + ' %'; },
    rows: [['backalley_kid', '+2,140 %', 'vinnie', 'lock', '41 lay lows'], ['NeonNina_ATL', '+1,985 %', 'rosa', 'midas', '38 lay lows'], ['dockrat', '+1,760 %', 'dee', 'hood', '35 lay lows'], ['Sal_Fan_88', '+1,512 %', 'kenji', 'bomb', '31 lay lows'], ['crowbar.queen', '+1,403 %', 'vinnie', 'track', '29 lay lows'], ['MamaG', '+1,350 %', 'rosa', 'night', '27 lay lows'], ['Kenji2k', '+1,190 %', 'kenji', 'lock', '24 lay lows'], ['luckylou', '+1,104 %', 'dee', 'midas', '22 lay lows']] },
  { n: 'COMPLETION %', note: 'Share of everything in the game: floors, bosses, outfits, cards, stickers.', me: [12077, 11, 640], mine: function (g, c) { return c.toFixed(1) + ' %'; },
    rows: [['dockrat', '96.4 %', 'dee', 'hood', 'Founder'], ['NeonNina_ATL', '94.8 %', 'rosa', 'midas', '3 cities'], ['backalley_kid', '93.1 %', 'vinnie', 'lock', '3 cities'], ['MamaG', '90.7 %', 'rosa', 'night', '3 cities'], ['Sal_Fan_88', '88.2 %', 'kenji', 'bomb', '2 cities'], ['luckylou', '85.9 %', 'dee', 'midas', '2 cities'], ['crowbar.queen', '84.0 %', 'vinnie', 'track', '2 cities'], ['Kenji2k', '81.6 %', 'kenji', 'lock', '2 cities']] }
];
var REW = [[1, '100 diamonds + 3 gifts', 100], [2, '150 diamonds + 3 Street Boxes', 150], [3, '200 diamonds + Tracksuit outfit', 200], [4, '300 diamonds + Vault Box', 300], [5, '400 diamonds + 2 Rep Crystals', 400], [6, '500 diamonds + Lookout outfit', 500], [7, '600 diamonds + 5 gifts', 600], [8, '800 diamonds + 10 Rep Shards', 800], [9, '900 diamonds + Bomb Squad outfit', 900], [10, '1,000 diamonds + 2 Rep Crystals', 1000], [11, '1,200 diamonds + card pack', 1200], [12, '1,500 diamonds + Uptown key', 1500], [13, '900 diamonds + Vault Box', 900], [14, '1000 diamonds + 2 Rep Crystals', 1000], [15, '1100 diamonds + 5 gifts', 1100], [16, '1200 diamonds + Street Box ×3', 1200], [17, '1300 diamonds + Rep Crystal', 1300], [18, '1400 diamonds + Vault Box', 1400], [19, '1500 diamonds + 3 Rep Crystals', 1500], [20, '1600 diamonds + Lucky Charm', 1600], [21, '1700 diamonds + Vault Box ×2', 1700], [22, '1800 diamonds + 5 gifts', 1800], [23, '1900 diamonds + 2 Rep Crystals', 1900], [24, '2000 diamonds + Gold frame shard', 2000], [25, '2100 diamonds + Vault Box', 2100], [26, '2200 diamonds + 2 Rep Crystals', 2200], [27, '2300 diamonds + 5 gifts', 2300], [28, '2400 diamonds + Street Box ×3', 2400], [29, '2500 diamonds + Rep Crystal', 2500], [30, '2600 diamonds + Vault Box', 2600], [31, '2700 diamonds + 3 Rep Crystals', 2700], [32, '2800 diamonds + Lucky Charm', 2800], [33, '2900 diamonds + Vault Box ×2', 2900], [34, '3000 diamonds + 5 gifts', 3000], [35, '3100 diamonds + 2 Rep Crystals', 3100], [36, 'Kingpin title, gold frame, last Ledger page', 0]];
var BBSET = window.__bbSet || (window.__bbSet = (function () { try { return JSON.parse(localStorage.getItem('bb_settings') || '{}'); } catch (e) { return {}; } })());
function setGet(k, def) { return BBSET[k] == null ? def : BBSET[k]; }
function setPut(k, v) { BBSET[k] = v; try { localStorage.setItem('bb_settings', JSON.stringify(BBSET)); } catch (e) {} window.dispatchEvent(new Event('bbset')); }
var SAVE_KEYS = ['floor', 'maxFloor', 'cash', 'tapLv', 'powLv', 'spdLv', 'bossLv', 'goods', 'cr', 'crewLv', 'run', 'nextRun', 'favors', 'favBought', 'bossCd', 'bossCdMax', 'lvl', 'xp', 'gads', 'golden', 'nodes'];
var CHAL = [
  { id: 'h1', n: 'CLEAN HANDS', r: 'Reach floor 10 without crowbar upgrades', w: '+5% crowbar damage, forever', need: 1, floor: 10, noTap: true },
  { id: 'h2', n: 'SOLO JOB', r: 'Beat Boss 1 with your crew benched', w: '+5% boss damage, forever', need: 1, boss: 1, noCrew: true },
  { id: 'h3', n: 'BROKE', r: 'Reach floor 15 with cash income halved', w: '+10% cash, forever', need: 2, floor: 15, halfCash: true },
  { id: 'h4', n: 'NO FIREWORKS', r: 'Complete floor 20 without gadgets', w: '+1 Firecracker charge', need: 4, floor: 21, noGad: true },
  { id: 'h5', n: 'FAST HANDS', r: 'Reach floor 25 within 2 hours of play', w: '+10% crew speed, forever', need: 6, floor: 25, time: 7200 },
  { id: 'h6', n: 'HEAT WAVE', r: 'Beat Boss 8 with bosses at double health', w: '+1 Rep Crystal', need: 8, boss: 8, heat: 2 }
];
var TREE = [
  { b: 'MUSCLE', col: '#ff6b6b', nodes: [['m1', 'HEAVY SWING', '+10% crowbar damage', 1, 5], ['m2', 'QUICK WRIST', '+10% swing speed', 1, 5], ['m6', 'CRIT EYE', '+2% crit chance', 1, 5], ['m3', 'BIG GAME', '+25% on big blocks', 2, 4], ['m7', 'CRUSHING BLOW', '+50% crit damage', 2, 4], ['m4', 'BOSS BREAKER', '+20% boss damage', 2, 5], ['m5', 'ONE MORE SECOND', '+5 s per boss fight', 3, 3], ['m8', 'VAULT MASTER', 'Boss cash and diamonds ×2', 4, 1]] },
  { b: 'BRAINS', col: '#6fd3ff', nodes: [['b1', 'CREW DRILLS', '+10% crew damage', 1, 5], ['b2', 'SHORT CUTS', '+10% crew walk speed', 1, 5], ['b6', 'FAST LEARNER', '+10% XP', 1, 5], ['b3', 'DOUBLE HAUL', '+5% double loot chance', 2, 5], ['b7', 'SHARD SENSE', '+10% Rep Shard rate', 2, 5], ['b4', 'NIGHT OWL', '+2 h offline limit', 2, 4], ['b8', 'AUTO CRAFT', 'Lou crafts the cheapest recipe for you', 3, 1], ['b5', 'AUTO LAY LOW', 'Lays low at your chosen run-ready %', 4, 1]] },
  { b: 'CHARM', col: '#ffd36a', nodes: [['c1', 'SMOOTH TALK', '+10% cash', 1, 5], ['c2', 'LUCKY STREAK', '+1% Golden Floor chance', 1, 5], ['c6', 'GOOD PRICE', '+10% loot sell price', 1, 5], ['c4', 'BULK DEALS', '−5% recipe loot cost', 2, 4], ['c7', 'OLD FRIENDS', '−3% favor price', 2, 5], ['c8', 'LUCKY NOSE', '+10% Lucky Find rate', 2, 5], ['c3', 'INSIDE MAN', 'Lock the Hot Tip in place', 3, 1], ['c5', 'CITY LEGEND', '+10% Street Cred', 4, 5]] }
];
var TREE_MAX = 0; TREE.forEach(function (B) { B.nodes.forEach(function (n) { TREE_MAX += n[4]; }); });
var PERKS = [['OLD CONNECTIONS', 'Start every run on floor 5 per level', 4, 5], ['DEEP POCKETS', '+25% cash per level', 20, 3], ['STEADY HANDS', '+10% crowbar damage per level', 20, 3], ['LOYAL CREW', '+10% crew speed per level', 10, 6], ['GOLDEN TOUCH', '+1% Golden Floor chance per level', 10, 8]];
SPR.gem = { p: { k: '#120e18', W: '#ffffff', s: '#bdeeff', S: '#6fd3ff', A: '#3aa0d6', a: '#1f6a9a' }, m: ['............', '...kkkkkk...', '..kWsSSsSk..', '.kWsSSSsSSk.', 'kkkkkkkkkkkk', 'kSSAAAAAASak', '.kSAAAAAAak.', '..kSAAAAak..', '...kSAAak...', '....kAak....', '.....kk.....'] };
SPR.case = { p: { k: '#120e18', B: '#6a4630', b: '#3a2418', h: '#8a5e40', y: '#ffc23d' }, m: ['.....kkkk.....', '....k....k....', '.kkkkkkkkkkkk.', 'kBhhhhhhhhhhBk', 'kBBBBBBBBBBBBk', 'kBBBBByyBBBBBk', 'kkkkkkyykkkkkk', 'kBBBBBBBBBBBBk', 'kBBBBBBBBBBBBk', 'kbbbbbbbbbbbbk', '.kkkkkkkkkkkk.'] };
SPR.moon = { p: { k: '#120e18', Y: '#ffe6a8', O: '#c4a060', w: '#ffffff' }, m: ['....kkkk....', '..kkYYYk....', '.kYYYkk.....', '.kYYk.......', 'kYYk......w.', 'kYYk.....www', 'kYYk......w.', 'kYYYk.......', '.kYOYk...kk.', '.kYOYYkkkYk.', '..kkOYYYYk..', '....kkkkk...'] };
SPR.coin2 = { p: { k: '#120e18', Y: '#ffc23d', W: '#fff4d6', O: '#c4881a' }, m: ['...kkkkkk...', '..kYYYYYYk..', '.kYWYkkYYOk.', 'kYWYkYYkYYOk', 'kYYYYYYkYYOk', 'kYYYYYkYYYOk', 'kYYYYkYYYYOk', 'kYYYkkkkYYOk', '.kYYYYYYYOk.', '..kOOOOOOk..', '...kkkkkk...'] };
SPR.gear = { p: { k: '#120e18', M: '#d6d4de', m: '#8a8898', o: '#ff8a2b' }, m: ['.....kk.....', '..kk.kMk.kk.', '..kMkkMMkMk.', '...kMMMMMk..', 'kkkMMkkkMMkk', 'kMMMk.o.kmMk', 'kMMMkooOkmMk', 'kkkMMkkkmMkk', '...kMmmmmk..', '..kMkmmkkMk.', '..kk.kmk.kk.', '.....kk.....'] };
SPR.vip = { p: { k: '#120e18', P: '#a35cff', p: '#6b3fa0', Y: '#ffc23d', W: '#e0d0ff', H: '#c99bff' }, m: ['kkkkkkkkkkkkkk', 'kHHHHHHHHHHHHk', 'kPYYkPPPPPPPPk', 'kPYYkPWWWWWPPk', 'kPkkkPPPPPPPPk', 'kPPPPPWWWPPPPk', 'kPPPPPPPPPPPPk', 'kppppppppppppk', 'kkkkkkkkkkkkkk'] };
SPR.fakeid = { p: { k: '#120e18', B: '#4c8dff', b: '#2a5ab0', s: '#e0a86e', S: '#5a3a28', W: '#e8f0ff' }, m: ['kkkkkkkkkkkkkk', 'kBBBBBBBBBBBBk', 'kBkkkkBWWWWWBk', 'kBkSSkBBBBBBBk', 'kBkssksWWWBBBk', 'kBksskBBBBBBBk', 'kBkkkkBWWWWBBk', 'kbbbbbbbbbbbbk', 'kkkkkkkkkkkkkk'] };
SPR.phone = { p: { k: '#120e18', P: '#4a3a68', p: '#2a2236', G: '#5be37a', w: '#b0aec0' }, m: ['......k...', '......k...', '..kkkkkk..', '..kPPPPk..', '..kGGGGk..', '..kGGGGk..', '..kPPPPk..', '..kwPwPk..', '..kPwPwk..', '..kwPwPk..', '..kppppk..', '..kkkkkk..'] };
SPR.charm = { p: { k: '#120e18', Y: '#ffc23d', w: '#fff4d6', O: '#c4881a' }, m: ['.kkk....kkk.', 'kYYYk..kYYYk', 'kYwYk..kYwYk', 'kYYYk..kYYYk', 'kYYYk..kYYYk', 'kYYYkkkkYYYk', 'kYYYYYYYYYYk', '.kYYYYYYYYk.', '..kOOOOOOk..', '...kkkkkk...'] };
SPR.glass = { p: { k: '#120e18', W: '#a0683e', Y: '#ffc23d', G: '#bdeeff' }, m: ['kkkkkkkkkk', 'kWWWWWWWWk', '.kGYYYYGk.', '..kGYYGk..', '...kYYk...', '....kk....', '...kGGk...', '..kGGYGk..', '.kGYYYYGk.', 'kWWWWWWWWk', 'kkkkkkkkkk'] };
SPR.trash = {"p":{"k":"#120e18","G":"#3e4e44","g":"#2a3830","H":"#5e7064","y":"#ffc23d"},"m":["..................",".......kkkk.......","......kHGGk.......",".......kyyk.......","......kkyykk......","....kkHGGGGGkk....","...kHHGGGGGGGgk...","..kHGGGGGGGGGGgk..","..kHGGGGGGgGGGgk..",".kHGGGGGGGGGGGGgk.",".kGGGGgGGGGGGGGgk.",".kGGGGGGGGGGGgGgk.",".kgGGGGGGGGGGGggk.","..kggGGGGGGGGggk..","...kkggggggggkk...",".....kkkkkkkk....."]};
SPR.news = {"p":{"k":"#120e18","W":"#ece4d0","w":"#c8c0aa","L":"#6b6178","s":"#b8905e"},"m":["..................","..................","..................","..kkkkkkkkkkkkkk..",".kWWLLLLLWWLLLWWk.",".kWwwwwwwwwwwwwWk.",".kkkkkkkskkkkkkkk.",".kWWLLWWWsWLLLWWk.",".kwwwwwwwswwwwwwk.",".kkkkkkkskkkkkkkk.",".kWWWLLLWsWWLLWWk.",".kWwwwwwwswwwwwwk.",".kssssssssssssssk.",".kwwwwwwwswwwwwwk.",".kkkkkkkkkkkkkkkk.",".................."]};
SPR.fish = {"p":{"k":"#120e18","F":"#9ac0d8","f":"#5a7a90","e":"#120e18","I":"#d8f4ff","W":"#a0683e","d":"#6a4228"},"m":["..................","..................",".....kk....kk.....","....kFfk..kfFk....","...kFFFFkkFFFFk...","..kkkkkkkkkkkkkk..",".kIIIIIIIIIIIIIIk.",".kWWWWWWWWWWWWWWk.",".kWdWWWWWWWWWWdWk.",".kWWWWWWWWWWWWWWk.",".kddddddddddddddk.",".kWWWWWWWWWWWWWWk.",".kWdWWWWWWWWWWdWk.",".kddddddddddddddk.","..kkkkkkkkkkkkkk..",".................."]};
SPR.barrel = {"p":{"k":"#120e18","R":"#b03a2e","r":"#7a2a22","h":"#d8584a","M":"#8a8ea0","Y":"#ffc23d"},"m":["..................","....kkkkkkkkkk....","...kMMMMMMMMMMk...","...kkkkkkkkkkkk...","...khRRRRRRRRrk...","...khRRRRRRRRrk...","...kMMMMMMMMMMk...","...khRRRRRRRRrk...","...khRRYYYYRRrk...","...khRRRRRRRRrk...","...kMMMMMMMMMMk...","...khRRRRRRRRrk...","...khRRRRRRRRrk...","...kMMMMMMMMMMk...","....kkkkkkkkkk....",".................."]};
SPR.tools = {"p":{"k":"#120e18","O":"#e06a2a","o":"#a04a1a","H":"#ff9a5a","M":"#c4c2cc"},"m":["..................","..................","..................",".......kkkk.......","......kMkkMk......","......kM..Mk......","..kkkkkkkkkkkkkk..",".kHHHHHHHHHHHHHHk.",".kOOOOOOOOOOOOOok.",".kkkkkkkMMkkkkkkk.",".kOOOOOOMMOOOOOok.",".kOOOOOOOOOOOOOok.",".kOOOOOOOOOOOOOok.",".kooooooooooooook.","..kkkkkkkkkkkkkk..",".................."]};
SPR.chips = {"p":{"k":"#120e18","R":"#ff4d4d","r":"#a02a2a","W":"#f2e9d8","B":"#4c8dff","b":"#2a5ab0"},"m":["..................","..................","..................","..kkkkkkk.........",".kRRWRRWRk........",".kkkkkkkkk.kkkkkk.",".kRWRRWRrkkBBWBBWk",".kkkkkkkkkkkkkkkkk",".kRRWRRWrkkBWBBWbk",".kkkkkkkkkkkkkkkkk",".kRWRRWRrkkBBWBBbk",".kkkkkkkkkkkkkkkkk",".kRRWRRWrkkBWBBWbk",".kkkkkkkkkkkkkkkkk",".kRWRRWRrkkBBWBBbk",".kkkkkkkkkkkkkkkkk"]};
SPR.slot = {"p":{"k":"#120e18","R":"#c43c3c","r":"#7a1a2a","Y":"#ffc23d","W":"#f2e9d8","s":"#ff4d4d"},"m":["..................","..kkkkkkkkkkkkkk..","..kYYYYYYYYYYYYk..","..kkkkkkkkkkkkkkRk","..kRRRRRRRRRRRRkkk","..kRkkkkkkkkkkRk.k","..kRkWWkWWkWWkRk.k","..kRksWksWksWkRkkk","..kRkWWkWWkWWkRk..","..kRkkkkkkkkkkRk..","..kRRRRRRRRRRRRk..","..krrrrYYYYrrrrk..","..kRRRRRRRRRRRRk..","..kkkkkkkkkkkkkk..","..krrk......krrk..","..kkkk......kkkk.."]};
SPR.cart = {"p":{"k":"#120e18","G":"#5be37a","g":"#2c8a45","M":"#c4c2cc","m":"#8a8898","D":"#3a3047"},"m":["..................","..................","..................","...kkkkkkkkkkkk...","..kGgGGgGGgGGgGk..","..kkkkkkkkkkkkkk..","k.kGGgGGgGGgGGgk..","k.kkkkkkkkkkkkkk..","kkkkkkkkkkkkkkkkk.","kkMMMMMMMMMMMMMMk.","..kMmMmMmMmMmMmk..","..kMMMMMMMMMMMMk..","..kkkkkkkkkkkkkk..","...kk........kk...","..kDDk......kDDk..","...kk........kk..."]};
SPR.art = {"p":{"k":"#120e18","f":"#ffc23d","F":"#c4881a","S":"#6fa0ff","Y":"#fff4d6","G":"#2c8a45","g":"#1f5e30"},"m":["..................",".kkkkkkkkkkkkkkkk.",".kffffffffffffffk.",".kfkkkkkkkkkkkkFk.",".kfkSSSSSSSYYSkFk.",".kfkSSSSSSYYYYkFk.",".kfkSSSSSSSYYSkFk.",".kfkSSSGSSSSSSkFk.",".kfkSSGGGSSSGSkFk.",".kfkSGGGGGSGGGkFk.",".kfkGGGgGGGGGGkFk.",".kfkgGGGGGGgGGkFk.",".kfkkkkkkkkkkkkFk.",".kFFFFFFFFFFFFFFk.",".kkkkkkkkkkkkkkkk.",".................."]};
SPR.diamond = {"p":{"k":"#120e18","W":"#ffffff","s":"#bdeeff","S":"#6fd3ff","A":"#3aa0d6","a":"#1f6a9a","P":"#c43c7c","p":"#7a2a4a"},"m":["..................","..................",".....kkkkkkkk.....","....kWsSSsSSsk....","...kWsSSSsSSSsk...","..kkkkkkkkkkkkkk..","..kSSAAAAAAAAASk..","...kSAAAAAAAAak...","....kSAAAAAAak....",".....kSAAAAak.....","......kSAAak......",".......kAak.......","...kkkkkkkkkkkk...","..kPPPPPPPPPPPPk..","..kppppppppppppk..","...kkkkkkkkkkkk..."]};
SPR.shard = {"p":{"k":"#120e18","W":"#ffe0f0","P":"#ff5fa8","p":"#c43c7c","d":"#7a2a4a"},"m":["....kk....","...kWPk...","..kWPPpk..","..kWPPpk..",".kWPPPPpk.",".kPPPPPpk.","..kPPPpk..","..kPPppk..","...kppk...","....kk...."]};
SPR.crystal = {"p":{"k":"#120e18","W":"#ffffff","w":"#ffe0f0","P":"#ff5fa8","p":"#c43c7c","d":"#7a2a4a"},"m":["......kk......",".....kWwk.....","....kWwPPk....","...kWwPPPpk...","..kWwPPPPPpk..",".kWwPPPPPPPpk.","kkkkkkkkkkkkkk","kPPPPPPPPPPPpk",".kPPPPPPPPPpk.","..kpPPPPPPpk..","...kpPPPPpk...","....kpPPpk....",".....kppk.....","......kk......"]};
SPR.favor = {"p":{"k":"#120e18","V":"#a35cff","v":"#6b3fa0","W":"#f2e9d8","Y":"#ffd36a"},"m":["...kkkkkk...","..kVVVVVVk..",".kVvWWWWvVk.","kVvWkkkkWvVk","kVWkYYYYkWVk","kVWkYkkkkWVk","kVWkYYYkkWVk","kVWkYkkkkWVk","kVvWkkkWWvVk",".kVvWWWWvVk.","..kvvvvvvk..","...kkkkkk..."]};
SPR.plus = { p: { k: '#120e18', G: '#5be37a' }, m: ['.kkk.', 'kkGkk', 'kGGGk', 'kkGkk', '.kkk.'] };
var TP = { k: '#120e18', W: '#f2e9d8', w: '#b3aac2', M: '#d6d4de', m: '#8a8898', R: '#ff4d4d', r: '#a02a2a', Y: '#ffc23d', O: '#c4881a', G: '#5be37a', g: '#2c8a45', B: '#6fd3ff', b: '#3a6fd6', P: '#ff8fc4', N: '#b88a58', n: '#6e4a2a' };
SPR.t_spd = { p: TP, m: ['....kkkk....','.....kk.....','...kkkkkk...','..kWWWWWWk..','.kWWWkWWWWk.','.kWWWkWWWWk.','.kWWWkkkWWk.','.kWWWWWWWWk.','.kwWWWWWWwk.','..kwWWWWwk..','...kkkkkk...','............'] };
SPR.t_eye = { p: TP, m: ['............','............','....kkkk....','..kkWWWWkk..','.kWWWkkWWWk.','kWWWkRRkWWWk','kWWWkRrkWWWk','.kWWWkkWWWk.','..kkWWWWkk..','....kkkk....','............','............'] };
SPR.t_burst = { p: TP, m: ['.....kk.....','....kYYk....','.k..kYYk..k.','.kk.kYYk.kk.','..kkYYYYkk..','kkkYYRRYYkkk','kYYYYRRYYYYk','.kkkYYYYkkk.','...kYkkYk...','..kYk..kYk..','.kYk....kYk.','.kk......kk.'] };
SPR.t_crown = { p: TP, m: ['............','.k...kk...k.','kYk.kYYk.kYk','kYYkYYYYkYYk','kYYYYkYYYYYk','kYYYYYkYYYYk','kYRYYkYYRYYk','kYYYYYkYYYYk','kOOOOkOOOOOk','kkkkkkkkkkkk','............','............'] };
SPR.t_book = { p: TP, m: ['............','.kkkkk.kkkk.','kBBBBBkWWWWk','kBbbbBkWwwWk','kBBBBBkWWWWk','kBbbbBkWwwWk','kBBBBBkWWWWk','kBbbbBkWwwWk','kBBBBBkWWWWk','kkkkkkkkkkkk','.....kk.....','............'] };
SPR.t_zz = { p: TP, m: ['.......kkkkk','.......kWWWk','.......kkWkk','.......kWWWk','kkkkkkkkkkkk','kWWWWWk.....','kkkkWWk.....','..kWWk......','.kWWk.......','kWWkkkk.....','kWWWWWk.....','kkkkkkk.....'] };
SPR.t_talk = { p: TP, m: ['.kkkkkkkkkk.','kWWWWWWWWWWk','kWWWkYkWWWWk','kWWkYYYYkWWk','kWWkYkkkkWWk','kWWWkYYYkWWk','kWWkkkkYkWWk','kWWkYYYYkWWk','kWWWWkYkWWWk','.kkWkkkkkkk.','..kWk.......','..kk........'] };
SPR.t_tag = { p: TP, m: ['......kkkkk.','.....kGGGGGk','....kGGkkGGk','...kGGGkkGGk','..kGGGGGGGGk','.kGGkGGGGGk.','kGGkGkGGGk..','kGGGkGGGk...','.kGGGGGk....','..kgGGk.....','...kgk......','....k.......'] };
SPR.t_clover = { p: TP, m: ['...kk..kk...','..kGGkkGGk..','..kGGGGGGk..','kkkGGgGGGkkk','kGGGGgGGGGGk','kGGgggGgggGk','kGGGGGgGGGGk','kkkGGgGGGkkk','..kGGGGGGk..','..kGGkgkGk..','...kk.kgk...','.......kk...'] };
SPR.t_trophy = { p: TP, m: ['.kkkkkkkkkk.','kkYYYYYYYYkk','kYkYWYYYYkYk','kYkYWYYYYkYk','.kkYYYYYYkk.','..kYYYYYYk..','...kOYYOk...','....kYYk....','....kOOk....','...kkkkkk...','..kNNNNNNk..','..kkkkkkkk..'] };
var TICON = { m1: 'crowbar', m2: 't_spd', m6: 't_eye', m3: 'safe', m7: 't_burst', m4: 't_crown', m5: 'glass', m8: 'vault', b1: 'tools', b2: 'sneaker', b6: 't_book', b3: 'duffel', b7: 'shard', b4: 'moon', b8: 'gear', b5: 't_zz', c1: 't_talk', c2: 'charm', c6: 't_tag', c4: 'box', c7: 'favor', c8: 't_clover', c3: 'fakeid', c5: 't_trophy' };
var COMP = {
  c_g1: [16, 14, [['gem', 2, 2]]], c_g2: [18, 14, [['gem', 0, 3], ['gem', 6, 0]]], c_g3: [20, 16, [['gem', 0, 5], ['gem', 8, 5], ['gem', 4, 0]]],
  c_g5: [22, 18, [['gem', 0, 7], ['gem', 10, 7], ['gem', 5, 3], ['gem', 0, 0], ['gem', 10, 0]]],
  c_case: [18, 18, [['gem', 1, 0], ['gem', 6, 1], ['case', 2, 7]]], c_vault: [22, 20, [['gem', 2, 0], ['gem', 9, 0], ['safe', 2, 4]]],
  c_head: [14, 12, [['head', 0, 2], ['plus', 9, 0]]], c_crates: [24, 18, [['crate', 0, 1], ['safe', 7, 2]]]
};
function iconURL(name, scale) {
  if (SPR[name]) return url(name, scale);
  var key = name + scale; if (URLS[key]) return URLS[key];
  var d = COMP[name], c = mk(d[0] * scale, d[1] * scale), x = c.getContext('2d'); x.imageSmoothingEnabled = false;
  d[2].forEach(function (p) { var b = spr(p[0]); x.drawImage(b.n, p[1] * scale, p[2] * scale, b.W * scale, b.H * scale); });
  return (URLS[key] = c.toDataURL());
}
var PERKDEF = [
  { id: 'cash', n: '2× CASH INCOME', d: 'Every break pays double', price: '€4.99', icon: 'coin2', x: '2×' },
  { id: 'cred', n: '2× STREET CRED', d: 'Double Cred when you lay low', price: '€4.99', icon: 'moon', x: '2×' },
  { id: 'stacks', n: '2× LOOT', d: 'Every break drops double loot for crafting', price: '€4.99', icon: 'grab', x: '2×' },
  { id: 'gadget', n: '3× GADGET DAMAGE', d: 'Firecracker and Lockpick hit harder', price: '€3.99', icon: 'fire', x: '3×' },
  { id: 'auto', n: 'AUTO GADGETS', d: 'Gadgets fire on their own when full', price: '€2.99', icon: 'gear', x: '' }
];
var PBUNDLES = [{ id: 'b1', perks: ['cash', 'cred'], n: '2× CASH + 2× STREET CRED', bonus: 525, price: '€7.99', i1: 'moon', i2: 'coin2', x: '2×' }, { id: 'b2', perks: ['stacks', 'gadget'], n: '2× LOOT + 3× GADGET DAMAGE', bonus: 375, price: '€6.99', i1: 'fire', i2: 'grab', x: '3×' }];
var PACKS = [
  { id: 'p_sh', n: 'REP SHARDS ×10', d: 'One Rep Crystal worth of shards', price: '€0.99', icon: 'shard', col: '#ff5fa8', grant: function (g) { g.shards += 10; return '+10 Rep Shards.'; } },
  { id: 'p_cr', n: 'REP CRYSTALS ×3', d: 'Spend straight in the Hustle Tree', price: '€2.99', icon: 'crystal', col: '#ff5fa8', grant: function (g) { g.crystals += 3; return '+3 Rep Crystals.'; } },
  { id: 'p_fa', n: 'FAVORS ×25', d: 'For crew power, speed and training', price: '€1.99', icon: 'favor', col: '#a35cff', grant: function (g) { g.favors += 25; return '+25 favors.'; } },
  { id: 'p_lo', n: 'LOOT DROP', d: '500 + 250 of this floor’s loot', price: '€1.99', icon: 'crate', col: '#ffb43a', grant: function (g) { var a = TIERS[lootIdx(g.floor)], b = TIERS[lootIdx(g.floor) + 1]; g.goods[a] = (g.goods[a] || 0) + 500; g.goods[b] = (g.goods[b] || 0) + 250; return '+500 ' + INFO[a].n.toLowerCase() + ', +250 ' + INFO[b].n.toLowerCase() + '.'; } },
  { id: 'p_ts', n: 'TIME SKIP 8 H', d: 'Eight hours of crew cash, now', price: '€1.99', icon: 'glass', col: '#5be37a', grant: function (g, s) { var v = s.crewDmg() / s.crewInt() * s.crewN() * .9 * 28800; g.cash += v; return '+' + money(v) + ' from eight hours of crew work.'; } },
  { id: 'p_in', n: 'INTEL TIP-OFF ×200', d: 'Goes into your intel bank. Max 216 intel a day still counts.', price: '€1.99', icon: 'glass', col: '#6fd3ff', grant: function (g) { g.intelBank += 200; return '+200 intel in your bank. It flows in at up to 216 a day.'; } },
  { id: 'p_vk', n: 'VAULT KEYS ×5', d: 'Each skips the short lie-low after a heist', price: '€1.99', icon: 'vault', col: '#ff6b6b', grant: function (g) { g.keys += 5; return '+5 Vault Keys.'; } }
];
var MEGA = [
  { id: 'm_hu', n: 'HUSTLER BUNDLE', v: '×4 VALUE', price: '€6.99', i1: 'crystal', i2: 'favor', items: ['30 Rep Shards', '5 Rep Crystals', '50 favors', '5 Vault Keys'], grant: function (g) { g.shards += 30; g.crystals += 5; g.favors += 50; g.keys += 5; return '30 shards, 5 crystals, 50 favors and 5 Vault Keys added.'; } },
  { id: 'm_cr', n: 'CRAFTER BUNDLE', v: '×3 VALUE', price: '€4.99', i1: 'crate', i2: 'crystal', items: ['2,000 + 1,000 floor loot', '3 Rep Crystals', '20 Rep Shards'], grant: function (g) { var a = TIERS[lootIdx(g.floor)], b = TIERS[lootIdx(g.floor) + 1]; g.goods[a] = (g.goods[a] || 0) + 2000; g.goods[b] = (g.goods[b] || 0) + 1000; g.crystals += 3; g.shards += 20; return 'Loot, 3 crystals and 20 shards added.'; } },
  { id: 'm_cw', n: 'CREW BUNDLE', v: '×5 VALUE', price: '€8.99', i1: 'favor', i2: 'moon', items: ['100 favors', 'Night Coat outfit', 'Bomb Squad outfit', 'Time Skip 8 h'], grant: function (g, s) { g.favors += 100; g.ownO.night = 1; g.ownO.bomb = 1; g.cash += s.crewDmg() / s.crewInt() * s.crewN() * .9 * 28800; return '100 favors, two outfits and eight hours of cash added.'; } },
  { id: 'm_ch', n: 'CHALLENGER BUNDLE', v: '×3 VALUE', price: '€3.99', i1: 'vault', i2: 'shard', items: ['10 Vault Keys', '20 Rep Shards', '500 diamonds'], grant: function (g) { g.keys += 10; g.shards += 20; g.gems += 500; return '10 Vault Keys, 20 shards and 500 diamonds added.'; } }
];
var SHOP = {
  featured: { id: 'starter', kind: 'eur', n: 'BOSS STARTER PACK', d: '1,200 diamonds, 5 Vault Boxes and a Lucky Sticker (+0.5% income, forever).', price: '€2.99', icon: 'c_vault' },
  gems: [{ id: 'g1', amt: 100, price: '€0.99', icon: 'c_g1' }, { id: 'g2', amt: 550, bonus: '+10%', price: '€4.99', icon: 'c_g2' }, { id: 'g3', amt: 1200, bonus: '+20%', price: '€9.99', icon: 'c_g3' }, { id: 'g4', amt: 2600, bonus: '+30%', price: '€19.99', icon: 'c_g5' }, { id: 'g5', amt: 7500, bonus: '+50%', price: '€49.99', icon: 'c_case' }, { id: 'g6', amt: 16000, bonus: '+60%', price: '€99.99', icon: 'c_vault' }],
  features: [{ id: 'double', n: 'DOUBLE HUSTLE', d: 'All cash ×2, forever.', price: '€4.99', icon: 'coin2', col: '#ffc23d' }, { id: 'night', n: 'NIGHT SHIFT', d: 'Crew works 24h offline instead of 8h.', price: '€3.99', icon: 'moon', col: '#6fd3ff' }, { id: 'auto', n: 'AUTO GADGETS', d: 'Gadgets fire on their own when full.', price: '€2.99', icon: 'gear', col: '#ff8a2b' }, { id: 'slot', n: '5TH CREW SLOT', d: 'Recruit now instead of at Boss Lv 6.', price: '€1.99', icon: 'c_head', col: '#5be37a' }, { id: 'vip', n: 'VIP CARD', d: 'Heat Meter fills 25% faster, forever. No subscription.', price: '€2.99', icon: 'vip', col: '#a35cff' }],
  bundles: [{ id: 'kit', n: 'HEIST KIT', d: 'Fake ID ×5 · Burner Phone ×5 · Lucky Charm ×3', price: '€1.99', icon: 'case' }, { id: 'haul', n: 'BOX HAUL', d: 'Street Box ×10 · Vault Box ×2', price: '€2.99', icon: 'c_crates' }],
  items: [{ id: 'i_id', n: 'Fake ID ×3', d: '+25% heist damage, 2 min each', cost: 120, icon: 'fakeid', col: '#4c8dff' }, { id: 'i_ph', n: 'Burner Phone ×3', d: '+50% crew speed, 3 min each', cost: 150, icon: 'phone', col: '#a35cff' }, { id: 'i_ch', n: 'Lucky Charm ×2', d: 'Lucky find every ~30 s, 2 min each', cost: 200, icon: 'charm', col: '#ffc23d' }, { id: 'i_sc', n: 'Street Box ×5', d: '25 diamonds + Fake ID each', cost: 250, icon: 'crate', col: '#9a9aa6' }, { id: 'i_vc', n: 'Vault Box', d: '100 diamonds + Burner Phone + Rep Shard', cost: 400, icon: 'safe', col: '#a35cff' }, { id: 'i_ts', n: 'Time Skip 2h', d: 'Two hours of crew cash, now', cost: 300, icon: 'glass', col: '#5be37a' }]
};

function mk(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function rng(s) { return function () { s |= 0; s = s + 0x6D2B79F5 | 0; var t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function disc(c, cx, cy, r, col) { c.fillStyle = col; for (var y = -r; y <= r; y++) { var w = Math.round(Math.sqrt(r * r - y * y)); c.fillRect(cx - w, cy + y, w * 2 + 1, 1); } }
function oval(c, cx, cy, rx, ry, col) { c.fillStyle = col; for (var y = -ry; y <= ry; y++) { var w = Math.round(rx * Math.sqrt(1 - (y * y) / (ry * ry))); c.fillRect(Math.round(cx - w), Math.round(cy + y), w * 2 + 1, 1); } }
function eob(x) { var n1 = 7.5625, d1 = 2.75; if (x < 1 / d1) return n1 * x * x; if (x < 2 / d1) return n1 * (x -= 1.5 / d1) * x + .75; if (x < 2.5 / d1) return n1 * (x -= 2.25 / d1) * x + .9375; return n1 * (x -= 2.625 / d1) * x + .984375; }
var CELLS = {};
function cells(name) { if (CELLS[name]) return CELLS[name]; var b = spr(name), real = !!CACHE[name], d = b.n.getContext('2d').getImageData(0, 0, b.W, b.H).data, out = []; for (var y = 0; y < b.H; y += 4) for (var x = 0; x < b.W; x += 4) { var on = 0; for (var yy = y; yy < Math.min(b.H, y + 4); yy++) for (var xx = x; xx < Math.min(b.W, x + 4); xx++) if (d[(yy * b.W + xx) * 4 + 3] > 0) on++; if (on > 3) out.push([x, y]); } if (real) CELLS[name] = out; return out; }
function glow(c, cx, cy, r, rgb, a) { var g = c.createRadialGradient(cx, cy, 0, cx, cy, r); g.addColorStop(0, 'rgba(' + rgb + ',' + a + ')'); g.addColorStop(1, 'rgba(' + rgb + ',0)'); c.fillStyle = g; c.fillRect(cx - r, cy - r, r * 2, r * 2); }

var LIMG = {};
function imgSpr(name) {
  if (typeof Image === 'undefined') return null;
  var im = LIMG[name]; if (!im) { im = LIMG[name] = new Image(); im.src = 'art/px/loot/' + name + '.png'; }
  if (!im.complete || !im.naturalWidth) return null;
  var S = 18, n = mk(S, S), a = n.getContext('2d'); a.imageSmoothingEnabled = true; a.drawImage(im, 0, 0, S, S);
  var d = a.getImageData(0, 0, S, S), p = d.data, top = S, bot = 0;
  for (var i = 0; i < p.length; i += 4) { if (p[i + 3] < 110) p[i + 3] = 0; else { p[i + 3] = 255; var y = Math.floor(i / 4 / S); top = Math.min(top, y); bot = Math.max(bot, y); } }
  a.putImageData(d, 0, 0);
  var wh = mk(S, S), b = wh.getContext('2d'); b.drawImage(n, 0, 0); b.globalCompositeOperation = 'source-in'; b.fillStyle = '#ffffff'; b.fillRect(0, 0, S, S);
  var gl = mk(S + 2, S + 2), g = gl.getContext('2d'); for (var ox = 0; ox < 3; ox++) for (var oy = 0; oy < 3; oy++) g.drawImage(wh, ox, oy); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#ffc23d'; g.fillRect(0, 0, S + 2, S + 2);
  return { n: n, w: wh, g: gl, W: S, H: S, top: top, bot: bot };
}
function spr(name) {
  if (CACHE[name]) return CACHE[name];
  if (!SPR[name]) { var ti = TIERS.indexOf(name), r = ti >= 16 ? imgSpr(name) : null; if (r) return (CACHE[name] = r); return spr(ti >= 0 ? TIERS[ti % 16] : 'box'); }
  var s = SPR[name], w = 0; s.m.forEach(function (r) { w = Math.max(w, r.length); });
  var h = s.m.length, n = mk(w, h), wh = mk(w, h), gl = mk(w + 2, h + 2);
  var a = n.getContext('2d'), b = wh.getContext('2d'), g = gl.getContext('2d');
  g.fillStyle = '#ffc23d'; b.fillStyle = '#ffffff';
  var top = h, bot = 0; s.m.forEach(function (row, y) { if (/[^.]/.test(row)) { top = Math.min(top, y); bot = Math.max(bot, y); } for (var x = 0; x < w; x++) { var ch = row[x]; if (!ch || ch === '.') continue; var col = s.p[ch]; if (!col) continue; a.fillStyle = col; a.fillRect(x, y, 1, 1); b.fillRect(x, y, 1, 1); g.fillRect(x, y, 3, 3); } });
  CACHE[name] = { n: n, w: wh, g: gl, W: w, H: h, top: top, bot: bot };
  return CACHE[name];
}
function url(name, scale) {
  var key = name + scale; if (URLS[key]) return URLS[key];
  var b = spr(name), c = mk(b.W * scale, b.H * scale), x = c.getContext('2d');
  x.imageSmoothingEnabled = false; x.drawImage(b.n, 0, 0, b.W * scale, b.H * scale);
  return (URLS[key] = c.toDataURL());
}
function charCanvas(id, frame, dir, of) {
  var key = 'ch' + id + frame + dir + (of || ''); var ov = of && OUTFITS[of] ? OUTFITS[of].p : null; if (CACHE[key]) return CACHE[key];
  var d = CHARS[id], w = d.m[0].length, pad = '....'.slice(0, (w - 12) / 2), rows = d.m.concat(LEGS[frame].map(function (r) { return pad + r; })), h = rows.length, c = mk(w, h), x = c.getContext('2d'), cc = (ov && ov.c) || d.p.c;
  rows.forEach(function (row, y) { row = (row + '..............').slice(0, w); for (var i = 0; i < w; i++) { var ch = row[i]; if (ch === '.') continue; var col = ch === 'L' ? lt(cc, .32) : (ov && ov[ch]) || d.p[ch] || SKIN[ch]; if (!col) continue; x.fillStyle = col; x.fillRect(dir > 0 ? i : w - 1 - i, y, 1, 1); } });
  return (CACHE[key] = c);
}
function drawChar(c, id, x, y, o) {
  x = Math.round(x); y = Math.round(y); var d = o.dir || 1, cv = charCanvas(id, o.step ? 1 : 0, d, o.of), w = cv.width;
  c.fillStyle = 'rgba(0,0,0,.42)'; c.fillRect(x - 5, y, 10, 1); c.fillRect(x - 4, y + 1, 8, 1);
  c.drawImage(cv, x - Math.floor(w / 2), y - cv.height + 1);
  if (o.tool === false) return;
  var hx = d > 0 ? x + 6 : x - 7;
  c.fillStyle = '#120e18';
  if (o.sw) { c.fillRect(d > 0 ? hx : hx - 5, y - 10, 6, 3); c.fillStyle = '#d6d4de'; c.fillRect(d > 0 ? hx : hx - 4, y - 9, 5, 1); c.fillRect(d > 0 ? hx + 4 : hx - 4, y - 8, 1, 1); }
  else { c.fillRect(hx - 1, y - 19, 3, 10); c.fillStyle = '#d6d4de'; c.fillRect(hx, y - 18, 1, 8); c.fillRect(d > 0 ? hx - 1 : hx, y - 18, 2, 1); c.fillStyle = '#ff4d4d'; c.fillRect(hx, y - 11, 1, 2); }
}
function charURL(id, scale, of) {
  var key = 'u' + id + scale + (of || ''); if (URLS[key]) return URLS[key];
  var cv = charCanvas(id, 0, 1, of), c = mk(cv.width * scale, cv.height * scale), x = c.getContext('2d');
  x.imageSmoothingEnabled = false; x.drawImage(cv, 0, 0, cv.width * scale, cv.height * scale);
  return (URLS[key] = c.toDataURL());
}
var BGIMG = {};
function ground(id, golden) {
  var c = mk(W, H), x = c.getContext('2d'), r = rng(id.length * 977 + 31), i, k, a, b;
  var bi = BGIMG[id]; if (bi && bi.complete && bi.naturalWidth) { var s0 = Math.max(W / bi.naturalWidth, H / bi.naturalHeight), dw0 = bi.naturalWidth * s0, dh0 = bi.naturalHeight * s0; x.imageSmoothingEnabled = true; x.drawImage(bi, (W - dw0) / 2, 0, dw0, dh0); x.fillStyle = 'rgba(11,10,18,.18)'; x.fillRect(0, 0, W, H); if (golden) { x.fillStyle = 'rgba(255,194,61,.14)'; x.fillRect(0, 0, W, H); } var vg0 = x.createLinearGradient(0, 0, W, 0); vg0.addColorStop(0, 'rgba(0,0,0,.35)'); vg0.addColorStop(.18, 'rgba(0,0,0,0)'); vg0.addColorStop(.82, 'rgba(0,0,0,0)'); vg0.addColorStop(1, 'rgba(0,0,0,.35)'); x.fillStyle = vg0; x.fillRect(0, 0, W, H); return c; }
  function f(col, X, Y, w, h) { x.fillStyle = col; x.fillRect(Math.round(X), Math.round(Y), w, h); }
  function noise(n, cols, y0) { for (i = 0; i < n; i++) f(cols[i % cols.length], r() * W, (y0 || 0) + r() * (H - (y0 || 0)), 1, 1); }
  function crack(n, col) { for (k = 0; k < n; k++) { a = r() * W; b = 30 + r() * (H - 32); var len = 8 + r() * 12; for (i = 0; i < len; i++) { f(col, a, b, 1, 1); a += r() < .65 ? 1 : 0; b += r() < .5 ? 1 : (r() < .5 ? -1 : 0); if (r() < .12) f(col, a + 1, b + 1, 1, 1); } } }
  function wallShadow(y) { f('#0b0910', 0, y, W, 1); for (i = 0; i < 6; i++) { x.fillStyle = 'rgba(0,0,0,' + (0.34 - i * 0.055) + ')'; x.fillRect(0, y + 1 + i, W, 1); } }
  function lamp(cx, cy, rad, a1) { glow(x, cx, cy, rad, '255,180,58', a1); oval(x, cx, cy + 1, 3, 1, 'rgba(0,0,0,.5)'); f('#1a1622', cx - 1, cy - 1, 3, 3); f('#ffe6a8', cx, cy, 1, 1); }
  if (id === 'alley') {
    f('#2b2633', 0, 0, W, H);
    noise(1500, ['#332d3c', '#25212c', '#2f2a37', '#221e28']);
    for (i = 0; i < 9; i++) f('#26222e', r() * W, 30 + r() * (H - 40), 8 + r() * 14, 4 + r() * 8);
    crack(10, '#18151d');
    for (i = 0; i < 8; i++) f('#7a6528', 2, 34 + i * 17, 1, 9);
    for (i = 0; i < 4; i++) f('#4a4552', 82 + i * 10, 154, 6, 14);
    [[98, 64], [40, 120], [108, 128]].forEach(function (p) { oval(x, p[0], p[1], 11, 4, '#191f33'); oval(x, p[0] + 1, p[1], 8, 2, '#1e2742'); f('#ff5fa8', p[0] - 5, p[1] - 1, 4, 1); f('#ffb43a', p[0] + 2, p[1] + 1, 3, 1); });
    oval(x, 70, 146, 6, 4, '#18151d'); oval(x, 70, 146, 5, 3, '#2a2531'); for (i = -4; i <= 4; i += 2) f('#1c1922', 70 + i, 143, 1, 7);
    f('#36181c', 0, 0, W, 27);
    for (var row = 0; row < 9; row++) { var off = row % 2 ? 3 : 0; for (var col = -1; col < W / 6 + 1; col++) f(r() < .5 ? '#6e3836' : '#64302f', col * 6 + off, row * 3, 5, 2); }
    [14, 44, 104].forEach(function (wx) { f('#120e14', wx - 1, 4, 14, 12); f('#ffcf6a', wx, 5, 12, 10); f('#e09a3a', wx, 5, 12, 3); f('#120e14', wx + 5, 5, 2, 10); f('#120e14', wx, 9, 12, 1); f('#4a2428', wx - 2, 15, 16, 2); });
    f('#120e14', 69, 8, 16, 19); f('#3a2420', 70, 9, 14, 18); f('#ffb43a', 81, 18, 1, 2);
    f('#4a4552', 66, 26, 22, 2);
    wallShadow(27);
    f('#120e18', 103, 18, 24, 13); f('#2c6a3a', 104, 21, 22, 9); f('#235a30', 103, 18, 24, 4); f('#3a8a4a', 104, 19, 22, 1); f('#120e18', 106, 31, 3, 2); f('#120e18', 120, 31, 3, 2);
    oval(x, 96, 30, 4, 2, '#141218'); oval(x, 95, 29, 2, 1, '#2e2a36'); oval(x, 90, 31, 3, 2, '#141218');
    lamp(30, 62, 36, .24); lamp(100, 142, 30, .18);
    glow(x, 77, 30, 26, '255,95,168', .16);
  } else if (id === 'docks') {
    f('#3d3e46', 0, 0, W, H);
    noise(1600, ['#45464f', '#34353d', '#41424b', '#393a42']);
    for (a = 0; a < W; a += 26) f('#2c2d34', a, 26, 1, H);
    for (b = 48; b < H; b += 22) { f('#2c2d34', 0, b, W, 1); f('#4a4b55', 0, b + 1, W, 1); }
    crack(6, '#2a2a31');
    for (k = 0; k < 6; k++) { a = 20 + r() * 90; b = 40 + r() * 110; oval(x, a, b, 5 + r() * 5, 2 + r() * 2, '#26262c'); f('#4a6a8a', a - 2, b - 1, 2, 1); f('#7a5aa8', a + 1, b, 2, 1); }
    f('#0f1c33', 118, 26, 12, H); for (i = 0; i < 40; i++) f(['#244a7a', '#18304e'][i % 2], 118 + r() * 12, 26 + r() * H, 2, 1);
    f('#6a5236', 115, 26, 3, H); f('#8a6a46', 115, 26, 1, H);
    for (b = 40; b < H; b += 30) { f('#120e18', 111, b, 5, 5); f('#4a4a52', 112, b + 1, 3, 3); f('#6a6a74', 112, b + 1, 3, 1); }
    for (a = 0; a < 116; a += 8) { f('#e0b030', a, H - 5, 4, 5); f('#1a1a1e', a + 4, H - 5, 4, 5); }
    [[24, 132], [80, 40]].forEach(function (p) { f('#120e18', p[0] - 1, p[1] - 1, 18, 12); f('#7a5636', p[0], p[1], 16, 10); for (i = 0; i < 3; i++) f('#5a3e26', p[0], p[1] + 2 + i * 3, 16, 1); });
    var cols = [['#a33a2e', '#7a2a22', '#c4584a'], ['#2e7a7a', '#1f5a5a', '#4a9a9a'], ['#c48a2a', '#8a5e1a', '#e0a84a'], ['#3a5aa3', '#2a4278', '#5a7ac4']];
    for (a = 0, k = 0; a < W; a += 34, k++) { var cc = cols[k % 4]; f(cc[2], a, 0, 33, 4); f(cc[0], a, 4, 33, 20); for (i = a + 2; i < a + 33; i += 3) f(cc[1], i, 5, 1, 18); f('#120e18', a + 33, 0, 1, 24); f(cc[1], a, 22, 33, 2); f('#d0d0d8', a + 14, 8, 1, 12); f('#d0d0d8', a + 18, 8, 1, 12); }
    wallShadow(24);
    lamp(44, 84, 36, .22); lamp(92, 150, 28, .16);
  } else if (id === 'casino') {
    f('#4a1426', 0, 0, W, H);
    noise(700, ['#541830', '#421222'], 26);
    for (b = 32; b < H; b += 10) for (a = (Math.round(b / 10) % 2) * 5 + 2; a < W; a += 10) { f('#8a6a2a', a, b - 1, 1, 1); f('#8a6a2a', a - 1, b, 3, 1); f('#8a6a2a', a, b + 1, 1, 1); f('#6a1a32', a, b, 1, 1); }
    f('#c9a040', 2, 30, W - 4, 1); f('#c9a040', 2, H - 3, W - 4, 1); f('#c9a040', 2, 30, 1, H - 33); f('#c9a040', W - 3, 30, 1, H - 33);
    f('#2a0a14', 0, 0, W, 27); f('#c9a040', 0, 25, W, 2);
    for (a = 4; a < W - 10; a += 15) { f('#120e18', a - 1, 3, 14, 23); f('#7a1a2a', a, 4, 12, 21); f('#a32a3a', a, 4, 12, 3); f('#1a0a12', a + 1, 9, 10, 7); f('#f2e9d8', a + 2, 10, 2, 5); f('#f2e9d8', a + 5, 10, 2, 5); f('#f2e9d8', a + 8, 10, 2, 5); f('#ffc23d', a + 5, 12, 2, 1); f('#5a0a1a', a, 20, 12, 5); f('#c4c2cc', a + 12, 9, 1, 5); f('#ff4d4d', a + 12, 8, 2, 2); }
    wallShadow(27);
    for (i = 0; i < 14; i++) { a = 8 + r() * 112; b = 36 + r() * 120; f('#1a0a12', a, b + 1, 3, 2); f(['#ff5fa8', '#6fd3ff', '#5be37a', '#f2e9d8'][i % 4], a, b, 3, 2); }
    glow(x, 36, 72, 36, '255,194,61', .18); glow(x, 98, 132, 32, '255,194,61', .14);
  } else if (id === 'rooftop') {
    f('#1f2532', 0, 0, W, H);
    noise(1800, ['#2a3242', '#161b25', '#262d3b', '#1b2130']);
    for (b = 46; b < H; b += 30) f('#181d28', 0, b + Math.round(r() * 4), W, 1);
    f('#0c0e1c', 0, 0, W, 16);
    for (a = 0; a < W; a += 9) { var bh = 4 + Math.round(r() * 9); f('#151a2c', a, 16 - bh, 8, bh); for (i = 0; i < 3; i++) if (r() < .6) f(r() < .5 ? '#ffcf6a' : '#6fd3ff', a + 1 + Math.round(r() * 5), 16 - bh + 1 + Math.round(r() * (bh - 2)), 1, 1); }
    f('#f2e9d8', 112, 2, 4, 4); f('#c4c2cc', 114, 3, 2, 2);
    f('#3a4252', 0, 16, W, 10); f('#4e5868', 0, 16, W, 2); for (a = 0; a < W; a += 6) f('#323a48', a, 18, 1, 8);
    wallShadow(26);
    [[26, 62], [94, 108]].forEach(function (p) { oval(x, p[0] + 9, p[1] + 11, 10, 2, 'rgba(0,0,0,.45)'); f('#120e18', p[0] - 1, p[1] - 5, 20, 16); f('#5a6272', p[0], p[1], 18, 10); f('#7a8292', p[0], p[1] - 4, 18, 4); oval(x, p[0] + 9, p[1] - 2, 5, 1, '#2a3040'); f('#3a4252', p[0] + 2, p[1] + 2, 14, 1); f('#3a4252', p[0] + 2, p[1] + 5, 14, 1); });
    f('#120e18', 53, 137, 22, 14); f('#1a2a40', 54, 138, 20, 12); f('#4e5868', 63, 138, 1, 12); for (i = 0; i < 5; i++) f('#6fd3ff', 56 + i, 140 + i, 1, 1);
    [[98, 52], [40, 108]].forEach(function (p) { oval(x, p[0], p[1], 9, 3, '#151b2c'); f('#ff5fa8', p[0] - 4, p[1] - 1, 3, 1); f('#6fd3ff', p[0] + 2, p[1] + 1, 3, 1); });
    glow(x, 128, 70, 44, '255,95,168', .16); glow(x, 18, 150, 32, '111,211,255', .1);
  } else {
    f('#17141f', 0, 0, W, H);
    for (b = 30; b < H; b += 12) f('#211c2b', 0, b, W, 1);
    for (a = 0; a < W; a += 12) f('#211c2b', a, 30, 1, H);
    for (b = 30; b < H; b += 12) for (a = 0; a < W; a += 12) f('#3a3047', a + 1, b + 1, 1, 1);
    f('#2a2533', 0, 0, W, 28); for (b = 3; b < 24; b += 5) f('#3a3047', 0, b, W, 1);
    for (a = 0; a < W; a += 8) { f('#e0b030', a, 24, 4, 4); f('#1a1a1e', a + 4, 24, 4, 4); }
    wallShadow(28);
    [[16, 150], [114, 150]].forEach(function (p) { oval(x, p[0], p[1], 12, 5, '#7a5a12'); oval(x, p[0], p[1] - 2, 10, 4, '#c4881a'); oval(x, p[0], p[1] - 4, 7, 3, '#ffc23d'); for (i = 0; i < 6; i++) f('#fff4d6', p[0] - 6 + r() * 12, p[1] - 6 + r() * 4, 1, 1); });
    [[18, 120], [112, 120]].forEach(function (p) { f('#120e18', p[0] - 7, p[1] - 5, 14, 10); f('#2c8a45', p[0] - 6, p[1] - 4, 12, 3); f('#5be37a', p[0] - 6, p[1] - 1, 12, 3); f('#2c8a45', p[0] - 6, p[1] + 2, 12, 2); });
    glow(x, 65, 92, 60, '255,77,77', .12);
  }
  if (golden) { x.fillStyle = 'rgba(255,194,61,.12)'; x.fillRect(0, 0, W, H); for (i = 0; i < 90; i++) f('#ffd36a', r() * W, 30 + r() * (H - 30), 1, 1); }
  var vg = x.createLinearGradient(0, 0, W, 0); vg.addColorStop(0, 'rgba(0,0,0,.35)'); vg.addColorStop(.18, 'rgba(0,0,0,0)'); vg.addColorStop(.82, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.35)'); x.fillStyle = vg; x.fillRect(0, 0, W, H);
  return c;
}

class Component extends DCLogic {
  constructor(props) {
    super(props);
    var d = props.district && START[props.district] ? props.district : 'docks';
    var scr = props.screen || 'hustle';
    this.state = { splash: !!props.splash, sel: 4, pt: props.progressTab ?? 0, tab: scr === 'boss' ? 'hustle' : scr, gift: !!props.gift, pick: scr === 'crew' ? 0 : -1, rk: 0, rs: 0 };
    this.canvasRef = React.createRef(); this.pageRef = React.createRef();
    this.gcache = {};
    var g = this.g = {
      floor: START[d], maxFloor: 24, cash: 2400000, gems: 1240, tapLv: 44, powLv: 22, spdLv: 8, bossLv: 5,
      goods: { trash: 3120, box: 2480, news: 1630, register: 760, fish: 214, crate: 40, duffel: 2 },
      cr: { dmg: 8, spd: 5, tools: 6, boots: 3, fire: 2, nose: 1 }, crewLv: [14, 9, 11, 6, 0],
      mode: 'hustle', hold: null, hcd: 0, t: 0, parts: [], texts: [], shake: 0, fade: 0, fdir: 0, banner: null, bt: 0,
      run: 3, nextRun: 1, shards: 7, crystals: 2, crystalsMade: 5, favors: 14, favBought: 40, nShard: 95, nLucky: 410, claimed: { 1: 1, 2: 1, 3: 1 }, chalDone: { h1: 1, h2: 1 }, tree: { m1: 2, b1: 1, c1: 1 }, keys: 0, intel: 120, intelBank: 0, intelDay: '', intelToday: 0, intelAcc: 0, delivered: 0, craftedSince: false, chal: null, chalRes: null, acT: 0, tip: 'crate', tipT: 1240, hinted: false, buff: 97, owned: { cash: true }, freeCd: 0, founderShow: !!props.founder, lvl: 12, xp: 340, bossCd: 754, bossCdMax: 14400, cred: 0, outfit: ['lock', 'hood', 'midas', 'track', 'street'], ownO: { street: 1, track: 1, lock: 1, midas: 1, hood: 1 }, sheet: null, toast: null, toastT: 0, golden: false, nodes: [], boss: null,
      gads: [
        { id: 'fire', n: 'FIRECRACKER', ch: 2, rt: 3, rec: 8, col: '#ff8a2b' },
        { id: 'grab', n: 'CASH GRAB', ch: 1, rt: 6, rec: 14, col: '#5be37a' },
        { id: 'pick', n: 'LOCKPICK', ch: 0, rt: 12, rec: 20, col: '#ffc23d' }
      ],
      rain: []
    };
    // PORT: a real game starts fresh or from the save game. Showcase props (screen, district, ...)
    // keep the prototype's demo state, which the screenshot tests use.
    this.live = !props.screen && !props.district && !props.away && !props.tutorial && !props.challenge && !props.splash;
    if (this.live) { Object.assign(g, freshState(), loadSave() || {}); this.state.splash = true; }
    else g.bag = { id: { count: 3, left: 97 }, phone: { count: 1, left: 0 }, charm: { count: 2, left: 0 }, street: 4, vault: 1, gold: 0, small: 67, big: 100 }; // PORT: demo Stash of the prototype
    ensureBag(g);
    for (var i = 0; i < 70; i++) g.rain.push({ x: Math.random() * W, y: Math.random() * H, s: 70 + Math.random() * 40 });
    this.newFloor(g.floor, !!props.golden, !this.live);
    g.crew = CREW.map(function (c, k) { return { k: k, x: 30 + k * 22, y: 150, tgt: -1, cd: Math.random() * .5, sw: 0, walk: 0, dir: 1, side: k % 2 ? 1 : -1 }; });
    if (scr === 'boss') this.enterBoss(true);
    if (props.challenge) this.startChal(props.challenge, true);
    var dd = !this.live && DIST.find(function (x) { return x.id === d; }); if (dd && dd.need >= g.bossLv) { g.bossLv = dd.need + 1; g.maxFloor = Math.max(g.maxFloor, START[d]); }
    g.crewSeen = this.crewN();
    this.syncSet(); this.onSet = () => { this.syncSet(); this.forceUpdate(); }; window.addEventListener('bbset', this.onSet);
    this.onUp = () => { this.g.hold = null; };
  }
  dist() { var f = this.g.floor; for (var i = 0; i < DIST.length; i++) if (f >= DIST[i].from && f <= DIST[i].to) return DIST[i]; return DIST[0]; }
  bounds() { var d = this.dist().id; return { x0: 26, x1: d === 'docks' ? 104 : 118, y0: 50, y1: d === 'docks' ? 156 : 162 }; }
  glob() { return Math.pow(1.25, this.g.bossLv - 1); }
  addIntel(n) { var g = this.g, d = new Date(clockNow()).toDateString(); /* PORT: server time */ if (g.intelDay !== d) { g.intelDay = d; g.intelToday = 0; } var a = Math.max(0, Math.min(n, INTEL_CAP - g.intelToday)); g.intelToday += a; g.intel += a; return a; }
  heistReq() {
    var g = this, G = this.g, L = G.bossLv, nF = Math.ceil(L * 10 / 3), rows = [], third = L % 3, k = TIERS[lootIdx(nF)], need = intelNeed(L), crewNeed = 3 * L, crewHave = G.crewLv.reduce(function (a, b) { return a + b; }, 0), lootNeed = 20 * L;
    rows.push({ ok: G.maxFloor >= nF, t: 'Blueprint: reach floor ' + nF, p: Math.min(1, G.maxFloor / nF), v: G.maxFloor + ' / ' + nF });
    if (!G.chal) rows.push({ ok: G.intel >= need, t: 'Intel on ' + BNAMES[Math.min(L, 36) - 1].toLowerCase().replace(/(^|[\s.'])([a-z])/g, function (m, a, b) { return a + b.toUpperCase(); }), p: need ? Math.min(1, G.intel / need) : 1, v: num(Math.floor(G.intel)) + ' / ' + num(need), intel: true });
    if (!G.chal && L > 1) { if (third === 0) rows.push({ ok: crewHave >= crewNeed, t: 'Crew ready: train to ' + crewNeed + ' total levels', p: Math.min(1, crewHave / crewNeed), v: crewHave + ' / ' + crewNeed, go: 'crew' });
      else if (third === 1) rows.push({ ok: G.delivered >= lootNeed, t: 'Payoff: hand Lou ' + lootNeed + ' ' + INFO[k].n.toLowerCase(), p: Math.min(1, G.delivered / lootNeed), v: num(G.delivered) + ' / ' + lootNeed, deliver: k, need: lootNeed });
      else rows.push({ ok: G.craftedSince, t: 'Tools: craft any upgrade at the Bench', p: G.craftedSince ? 1 : 0, v: G.craftedSince ? 'done' : '0 / 1', go: 'fence' }); }
    return rows;
  }
  heistReady() { return this.g.bossCd <= 0 && this.heistReq().every(function (r) { return r.ok; }); }
  tl(id) { return this.g.tree[id] || 0; }
  tr(id) { return this.tl(id) > 0; }
  treePts() { return this.g.crystals; }
  treeTot() { var s = 0, t = this.g.tree; Object.keys(t).forEach(function (k) { s += t[k]; }); return s; }
  treeCost(base) { var n = Math.max(0, this.treeTot() - 3); return Math.max(base, Math.round(base * (1 + n * 0.02))); }
  favPrice(n) { var c = 250 * Math.pow(1.12, this.g.favBought) * (Math.pow(1.12, n || 1) - 1) / 0.12; return Math.round(c * (1 - .03 * this.tl('c7'))); } // closed form of the old per-favor loop (it ran millions of times at high levels)
  addShard(x, y, n) { var g = this.g; g.shards += n; g.parts.push({ t: 'fly', img: spr('shard').n, x: x, y: y, vx: 0, vy: -40, gr: 0, age: 0, life: 2, tx: 113, ty: -14 }); this.txt(x, y, '+' + n + ' REP SHARD', '#ff8fc4', 18); for (var q = 0; q < 8; q++) g.parts.push({ x: x, y: y, vx: (Math.random() - .5) * 50, vy: -50 - Math.random() * 30, gr: 60, col: q % 2 ? '#ff5fa8' : '#ffe0f0', life: .7, sz: 2 }); }
  runsFor(f) { return 5 + Math.floor((f - 1) / 3); }
  tapDmg() { var g = this.g; return (g.owned.founder ? 1.25 : 1) * this.presMul() * (1 + .1 * this.lpl(2)) * 4 * Math.pow(1.08, g.tapLv) * this.glob() * Math.pow(1.08, g.cr.dmg) * Math.pow(1.03, crL(g, 'kit')) * (1 + 0.1 * this.tl('m1')) * (g.chalDone.h1 ? 1.05 : 1); }
  crewDmg() { var g = this.g; return this.presMul() * 2 * Math.pow(1.08, g.powLv) * this.glob() * (1 + g.crewLv[0] * 0.01) * Math.pow(1.06, g.cr.tools) * Math.pow(1.05, crL(g, 'chem')) * Math.pow(1.03, crL(g, 'kit')) * (1 + 0.1 * this.tl('b1')); }
  crewN() { var g = this.g, n = 0; if (g.maxFloor >= 3 || g.bossLv > 1) n = 1; if (g.bossLv > 1) n = 2; if (g.bossLv > 2) n = 3; if (g.bossLv > 4) n = 4; if (g.bossLv > 6) n = 5; if (g.owned.slot && n < 5) n++; return n; } // PORT: 5th member after Boss 6; the 5th Crew Slot brings the next member in early
  crewInt() { return 0.9 / (1 + Math.min(this.g.spdLv, 30) * 0.1) / (1 + this.g.cr.boots * 0.04) / (1 + .1 * this.lpl(3)) / (bagOn(this.g.bag, 'phone') ? 1.5 : 1); }
  /** PORT: Fake ID from the Stash, +25 % damage in heists. */
  heistMul() { return bagOn(this.g.bag, 'id') ? 1.25 : 1; }
  gadMax(id) { return (id === 'fire' ? 2 + Math.floor(this.g.cr.fire / 3) : id === 'grab' ? 2 : 1) + (this.g.owned.founder ? 2 : 0); }
  goldChance() { var g = this.g; return 0.01 * this.lpl(4) + 0.05 + g.cr.nose * 0.005 + 0.01 * this.tl('c2') + g.crewLv[1] * 0.002 + g.outfit.filter(function (o) { return o === 'hood'; }).length * 0.03; }
  // PORT: Lay Low (prestige). The prototype showed the screen but had no way to lay low and did
  // not apply the Street Cred bonus. g.cred = all Cred ever earned (bonus +1.5 % each on cash and
  // damage), g.credSpent = Cred spent on perks, g.lp = perk levels (index into PERKS).
  presMul() { return 1 + 0.015 * (this.g.cred || 0); }
  lpl(i) { var lp = this.g.lp; return (lp && lp[i]) || 0; }
  cashMul() { var o = this.g.owned; return (o.cash ? 2 : 1) * (o.double ? 2 : 1) * (o.starter ? 1.005 : 1) * this.presMul() * (1 + .25 * this.lpl(1)); } // PORT: Double Hustle and Lucky Sticker
  credFree() { return Math.max(0, (this.g.cred || 0) - (this.g.credSpent || 0)); }
  credGain() { var g = this.g, beaten = g.bossLv - 1; return Math.floor((Math.pow(g.maxFloor, 1.5) / 6 + beaten * 3) * (g.owned.cred ? 2 : 1) * (1 + 0.1 * this.tl('c5'))); }
  canLayLow() { var g = this.g; return !g.chal && g.mode !== 'boss' && g.bossLv - 1 >= 8 && this.credGain() > 0; }
  buyPerk(i) {
    var g = this.g, p = PERKS[i], lv = this.lpl(i); if (!p || lv >= p[2]) return;
    if (this.credFree() < p[3]) { this.toast('Not enough Street Cred. Lay low to earn more.'); this.forceUpdate(); return; }
    g.lp = g.lp || []; g.lp[i] = lv + 1; g.credSpent = (g.credSpent || 0) + p[3]; this.sfx('buy'); this.toast(p[0] + ' Lv ' + (lv + 1) + '.'); this.forceUpdate();
  }
  layLow() {
    var g = this.g; if (!this.canLayLow()) return;
    var now = Date.now(); if (!this._layArm || now - this._layArm > 5000) { this._layArm = now; this.toast('Tap LAY LOW again to restart for +' + this.credGain() + ' Street Cred.'); this.forceUpdate(); return; }
    this._layArm = 0;
    var gain = this.credGain(), start = Math.max(1, 5 * this.lpl(0));
    g.cred = (g.cred || 0) + gain; g.shards += Math.floor(gain / 10); g.layLows = (g.layLows || 0) + 1;
    Object.assign(g, { floor: start, maxFloor: start, run: 1, nextRun: 1, cash: 0, tapLv: 0, powLv: 0, spdLv: 0, crewLv: [0, 0, 0, 0, 0], cr: { dmg: 0, spd: 0, tools: 0, boots: 0, fire: 0, nose: 0 }, goods: {}, favors: 0, favBought: 0, lvl: 1, xp: 0 });
    g.mode = 'hustle'; g.boss = null; g.banner = null; g.fdir = 0; g.fade = 0; g.hold = null; g.dc = null;
    this.newFloor(start, false, false);
    this.trackSeen(); this.sfx('win');
    this.toast('You laid low. +' + gain + ' Street Cred, prestige bonus now +' + Math.round(g.cred * 1.5) + ' %.');
    this.setTab('hustle');
  }
  needXp() { return Math.round(100 * Math.pow(1.18, this.g.lvl)); }
  newFloor(f, forceGold, partial) {
    var g = this.g; g.floor = f; var b = this.bounds(), r = Math.random, t = lootIdx(f), nodes = [], tries = 0;
    g.golden = forceGold || r() < this.goldChance();
    while (nodes.length < 18 && tries < 900) {
      tries++; var x = Math.round(b.x0 + r() * (b.x1 - b.x0)), y = Math.round(b.y0 + r() * (b.y1 - b.y0)), ok = true;
      for (var i = 0; i < nodes.length; i++) { var dx = nodes[i].x - x, dy = nodes[i].y - y; if (dx * dx + dy * dy < (nodes[i].big ? 32 * 32 : 21 * 21)) { ok = false; break; } }
      if (!ok) continue;
      var big = r() < .12, sec = r() < .36, ty = r() < .05 ? 'duffel' : TIERS[t + (sec ? 1 : 0)], hp = Math.round(40 * HPF(f) * Math.pow(1.08, (g.run || 1) - 1) * (sec ? 1.6 : 1) * (big ? 4 : 1));
      if (big && (y < b.y0 + 10 || x < b.x0 + 6 || x > b.x1 - 6 || nodes.some(function (m) { return (m.x - x) * (m.x - x) + (m.y - y) * (m.y - y) < 32 * 32; }))) continue;
      var n = { t: ty, x: x, y: y, hp: hp, max: hp, fl: 0, sh: 0, mark: false, big: big, sec: sec };
      if (partial) { var q = r(); if (q < .3) n.hp = 0; else if (q < .55) n.hp = Math.max(1, Math.round(hp * (.25 + r() * .6))); }
      n.sp = partial ? 1 : -nodes.length * .035; nodes.push(n);
    }
    nodes.sort(function (a, c) { return a.y - c.y; });
    g.nodes = nodes; g.runT = g.t; g.runCash = 0; g.runDrop = {};
    if (g.crew) g.crew.forEach(function (c) { c.tgt = -1; });
    if (f > g.maxFloor) g.maxFloor = f;
  }
  componentDidMount() {
    if (this.live) initStore({ verify: verifyPurchase, deliver: (id, tx) => this.deliverIap(id, tx), prices: (p) => { this.iapPrices = p; } }); // PORT: real purchases
    var cv = this.canvasRef.current; if (!cv) return; var self0 = this;
    [['alley', 'art/px/bg-alley.png'], ['docks', 'art/docks.png'], ['casino', 'art/px/bg-casino.png'], ['rooftop', 'art/px/bg-rooftop.png'], ['mall', 'art/px/bg-mall.png'], ['diamond', 'art/px/bg-diamond.png'], ['bank', 'art/px/bg-bank.png'], ['museum', 'art/px/bg-museum.png'], ['exchange', 'art/px/bg-exchange.png'], ['airfield', 'art/px/bg-airfield.png'], ['penthouse', 'art/px/bg-penthouse.png'], ['spire', 'art/px/bg-spire.png']].forEach(function (p) { if (!BGIMG[p[0]]) { var im = new Image(); im.src = p[1]; BGIMG[p[0]] = im; } var im2 = BGIMG[p[0]]; if (!im2.complete) im2.addEventListener('load', function () { self0.gcache = {}; }); });
    TIERS.slice(16).forEach(function (k) { imgSpr(k); });
    this.gcache = {};
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = W * SC * this.dpr; cv.height = H * SC * this.dpr; this.ctx = cv.getContext('2d');
    var loc = (e) => { var rc = cv.getBoundingClientRect(); return { x: (e.clientX - rc.left) / rc.width * W, y: (e.clientY - rc.top) / rc.height * H }; };
    cv.addEventListener('pointerdown', (e) => { if (e.button) return; try { cv.setPointerCapture(e.pointerId); } catch (x) {} this.g.hold = loc(e); this.g.hcd = 0; this.g.hinted = true; e.preventDefault(); });
    cv.addEventListener('pointermove', (e) => { if (this.g.hold) this.g.hold = loc(e); });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach((ev) => cv.addEventListener(ev, this.onUp));
    window.addEventListener('pointerup', this.onUp); window.addEventListener('blur', this.onUp);
    this.last = performance.now(); this.lastUi = 0;
    var step = () => { var t = performance.now(), dt = Math.min(.05, (t - this.last) / 1000); this.last = t; try { this.update(dt); this.draw(); } catch (err) { console.error(err); } if (t - this.lastUi > 150) { this.lastUi = t; this.forceUpdate(); } };
    this.raf = setInterval(step, 33);
    this.musT = setInterval(() => { try { this.musSched(); } catch (e) {} }, 60);
    var last = 0; try { last = +localStorage.getItem('bb_lastSeen') || 0; } catch (e) {}
    var live = !this.props.screen && !this.props.district && !this.props.away && !this.props.tutorial;
    if (this.props.away) { var cdKeep = this.g.bossCd; this.checkAway(this.props.away * 60); this.g.bossCd = cdKeep; if (this.g.away) { this.g.away.bossReady = false; this.g.away.bossLeft = cdKeep || 0; } }
    if (!live) return;
    if (last) this.checkAway((clockNow() - last) / 1000);
    this.trackSeen(); this.seenT = setInterval(() => this.trackSeen(), 5000); this.onHide = () => this.trackSeen(true); window.addEventListener('pagehide', this.onHide);
    this.onVis = () => { if (document.hidden) { this.trackSeen(true); } else { var l = 0; try { l = +localStorage.getItem('bb_lastSeen') || 0; } catch (e) {} if (l) this.checkAway((clockNow() - l) / 1000); this.trackSeen(); } };
    document.addEventListener('visibilitychange', this.onVis);
  }
  offRate() { var g = this.g, night = g.outfit && Object.keys(g.outfit).some(function (k) { return g.outfit[k] === 'night'; }); return this.crewDmg() / this.crewInt() * this.crewN() * .9 * (CAF(g.floor) / HPF(g.floor)) * this.cashMul() * 0.5 * (night ? 2 : 1) * (1 + .05 * crL(g, 'lamp')); }
  offCap() { return (this.g.owned.founder || this.g.owned.night ? 24 : 8) * 3600; }
  checkAway(sec) {
    var g = this.g; if (g.away && !g.away.done) return; if (sec < 60) return;
    var cap = this.offCap(), used = Math.min(sec, cap), cash = this.offRate() * used, loot = Math.floor(used / 6);
    var cd0 = g.bossCd || 0; g.bossCd = Math.max(0, cd0 - sec);
    g.away = { sec: sec, used: used, cap: cap, cash: cash, loot: loot, intel: Math.floor(used / 240), bossReady: cd0 > 0 && g.bossCd === 0, bossLeft: g.bossCd, done: false };
    this.forceUpdate();
  }
  trackSeen(push) { try { localStorage.setItem('bb_lastSeen', String(clockNow())); } catch (e) {} if (this.live && !this.wiped && writeSave(this.g, SAVE_KEYS)) { mirrorSave(); this.cloudPush(push); } } // PORT: also writes the save game
  // PORT: cloud save, at most once a minute and whenever the app goes to the background.
  cloudPush(force) {
    if (!serverOnline() || this.wiped || this.g.chal) return; var t = Date.now(); if (!force && t - (this._pushT || 0) < 60000) return; this._pushT = t; var self = this;
    pushSave(this.boardStats()).then(function (r) { if (r === 'reload' && !self.wiped) { self.wiped = true; self.toast('Loading the newer save from your other device…'); self.forceUpdate(); setTimeout(function () { location.reload(); }, 1200); } });
  }
  completion() { var g = this.g, beaten = g.bossLv - 1, albN = TIERS.slice(0, 48).filter(function (k) { return (g.goods[k] || 0) > 0; }).length + beaten; return Math.round((Math.min(g.maxFloor, 120) / 120 * 25 + beaten / 36 * 30 + Object.keys(g.ownO).length / 7 * 15 + Math.min(g.lvl, 60) / 60 * 15 + albN / 84 * 15) * 10) / 10; }
  boardStats() { var g = this.g, o = g.owned || {}; return { maxFloor: g.maxFloor, beaten: g.bossLv - 1, prestige: Math.round((g.cred || 0) * 1.5), completion: this.completion(), paid: Object.keys(o).some(function (k) { return o[k] && k !== 'ring'; }), crew: 'vinnie', outfit: g.outfit[0] }; }
  // PORT: real leaderboard from the server. RK index 0 = fastest finish, 1 = prestige, 2 = completion.
  loadBoard(i) { var self = this, kind = ['finish', 'prestige', 'completion'][i]; if (!serverOnline() || !kind) return; this.boards = this.boards || {}; if (this.boards[kind] && Date.now() - this.boards[kind].t < 30000) return; this.boards[kind] = { t: Date.now(), rows: (this.boards[kind] || {}).rows || null, me: null }; boardTop(kind).then(function (b) { self.boards[kind] = { t: Date.now(), rows: b.rows, me: b.me }; self.forceUpdate(); }).catch(function () { self.boards[kind].t = 0; }); }
  componentWillUnmount() { if (this.onSet) window.removeEventListener('bbset', this.onSet); clearInterval(this.musT); clearInterval(this.seenT); if (this.onVis) document.removeEventListener('visibilitychange', this.onVis); clearInterval(this.raf); window.removeEventListener('pointerup', this.onUp); window.removeEventListener('blur', this.onUp); }
  componentDidUpdate() {
    var tab = this.state.tab; if (this._lastTab !== tab) { this._lastTab = tab; if (this.pageRef.current) this.pageRef.current.scrollTop = tab === 'tower' ? Math.max(0, (this._towerOff || 0) - 180) : 0; }
  }
  setTab(t) { this.g.hold = null; this.setState({ tab: t }); }
  txt(x, y, s, col, size) { if (this.g.bigTxt) size = Math.round(size * 1.35); var g = this.g; g.texts.push({ x: x, y: y, s: s, col: col, size: size, life: .7 }); if (g.texts.length > 26) g.texts.shift(); }
  burst(x, y, col, n, sp) { for (var i = 0; i < n; i++) { var a = Math.random() * Math.PI * 2, v = sp * (.4 + Math.random() * .6); this.g.parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - sp * .3, gr: 120, col: col, life: .4 + Math.random() * .3, sz: 1 }); } }
  shatter(n) {
    var g = this.g, b = spr(n.t), s = n.big ? 2 : 1, X = n.x - Math.floor(b.W * s / 2), Y = n.y - b.bot * s, cx = b.W / 2;
    cells(n.t).forEach(function (q) { g.parts.push({ t: 'chunk', img: b.n, sx: q[0], sy: q[1], sw: Math.min(4, b.W - q[0]), sh: Math.min(4, b.H - q[1]), s: s, x: X + q[0] * s, y: Y + q[1] * s, vx: (q[0] + 2 - cx) * 6 * s + (Math.random() - .5) * 30, vy: -50 - Math.random() * 60, gr: 260, fy: n.y - 2 + Math.random() * 5, life: .8 + Math.random() * .5 }); });
  }
  hit(i, amt, tap, who) {
    var g = this.g, n = g.nodes[i]; if (!n || n.hp <= 0 || g.banner || (n.sp != null && n.sp < .6)) return;
    var crit = tap && Math.random() < .08 + .02 * this.tl('m6') + .01 * crL(g, 'grip'); if (crit) amt *= 3 + 0.5 * this.tl('m7'); if (n.big) amt *= (1 + 0.25 * this.tl('m3')) * (1 + 0.1 * crL(g, 'sledge'));
    n.hp -= amt; n.fl = .07; n.sh = .12; n.sq = .14; this.sfx(crit ? 'crit' : tap ? 'hit' : 'crew'); if (tap && g.tut === 0) g.tut = 1;
    this.burst(n.x, n.y - 6, INFO[n.t].c, 2, 30);
    var hy = n.y - (n.big ? 14 : 7); g.parts.push({ t: 'ring', x: n.x, y: hy, r: 2, vr: crit ? 90 : 55, life: .16, max: .16, col: crit ? '#ffb43a' : '#f2e9d8' });
    for (var q2 = 0; q2 < (crit ? 7 : 3); q2++) { var an2 = Math.random() * Math.PI * 2, v2 = 60 + Math.random() * 60; g.parts.push({ t: 'spark', x: n.x, y: hy, vx: Math.cos(an2) * v2, vy: Math.sin(an2) * v2 - 20, gr: 160, life: .22, col: crit ? '#ffd36a' : '#ffffff' }); }
    if (crit) { g.stop = .05; g.shake = Math.max(g.shake, .1); }
    this.txt(n.x, n.y - 16, (crit ? 'CRIT ' : '-') + num(amt), crit ? '#ffb43a' : '#f2e9d8', crit ? 20 : 16);
    if (n.hp <= 0) {
      n.hp = 0;
      var tipped = n.t === g.tip, cash = (tipped ? 1.5 : 1) * (1 + 0.1 * this.tl('c1')) * (g.chalDone.h3 ? 1.1 : 1) * (n.sec ? 1.6 : 1) * (n.big ? 4 : 1) * 0.9 * 40 * CAF(g.floor) * Math.pow(1.08, g.run - 1) * (1 + g.lvl * 0.02) * (who != null && g.outfit[who] === 'midas' ? 1.15 : 1) * this.cashMul() * (n.mark ? 2 : 1) * (g.golden ? 3 : 1) * (1 + g.crewLv[2] * 0.01);
      cash *= (1 + .04 * crL(g, 'cash')) * Math.pow(1.03, crL(g, 'kit')); if (g.chal && g.chal.c.halfCash) cash *= .5; g.cash += cash; g.runCash = (g.runCash || 0) + cash; var drop = (n.big ? 4 : 1) * (g.owned.stacks ? 2 : 1) * (tipped ? 2 : 1) * (Math.random() < .05 * this.tl('b3') ? 2 : 1) * (Math.random() < .05 * crL(g, 'bag') ? 2 : 1) * (g.owned.founder && Math.random() < .02 ? 2 : 1); g.goods[n.t] = (g.goods[n.t] || 0) + drop; (g.runDrop = g.runDrop || {})[n.t] = ((g.runDrop || {})[n.t] || 0) + drop; if (n.t !== 'duffel') this.txt(n.x, n.y - 30, '+' + drop + ' ' + INFO[n.t].n.toLowerCase(), INFO[n.t].c, 15); g.xp += Math.ceil(n.max / 10 * (1 + .1 * this.tl('b6')) * (1 + .05 * crL(g, 'book')) * (g.owned.founder ? 1.25 : 1)); while (g.xp >= this.needXp()) { g.xp -= this.needXp(); g.lvl++; this.toast('Hustler level ' + g.lvl + '. Cash +2%.'); }
      if (n.t === 'diamond') g.gems += 2; if (n.t === 'duffel') g.gems += 5;
      this.shatter(n); this.sfx(n.big ? 'bigbreak' : 'break'); if (g.tut === 1) { g.tut = 2; g.tutLv0 = g.tapLv; }
      for (var k = 0; k < (n.big ? 6 : 3); k++) g.parts.push({ t: 'coin', x: n.x, y: n.y - 8, vx: (Math.random() - .5) * 60, vy: -70 - Math.random() * 40, gr: 260, fy: n.y + 2, age: 0, life: 2.2, tx: 40, ty: -14, ph: Math.random() * 4 });
      g.parts.push({ t: 'dust', x: n.x, y: n.y, r: 3, vr: 22, life: .4, max: .4, col: 'rgb(200,190,180)', a: .35 });
      if (n.big) { g.shake = Math.max(g.shake, .18); g.stop = .07; }
      this.txt(n.x, n.y - 20, '+' + money(cash), '#5be37a', 22);
      if (g.nodes.every(function (m) { return m.hp <= 0; })) this.cleared();
    }
  }
  cleared() {
    this.sfx('clear');
    var g = this.g, nf = g.floor + 1, nd = DIST.find(function (d) { return nf >= d.from && nf <= d.to; });
    g.hold = null; var R = this.runsFor(g.floor);
    var dur = g.t - (g.runT || 0); if (g.run < R && dur < 2 && !g.chal) { var k = R - g.run, mlt = 0; for (var i = 1; i <= k; i++) mlt += Math.pow(1.08, i); var won = (g.runCash || 0) * mlt; g.cash += won; var rd = g.runDrop || {}; Object.keys(rd).forEach(function (t) { g.goods[t] = (g.goods[t] || 0) + Math.round(rd[t] * k); }); this.toast('Too easy. Crew swept the last ' + k + ' runs: +' + money(won) + '.'); g.run = R; }
    if (g.run < R) { g.next = g.floor; g.nextRun = g.run + 1; g.banner = { t: 'RUN ' + g.run + '/' + R + ' CLEARED', s: 'Run ' + (g.run + 1) + ' is 8% tougher' }; g.bt = (g.t - (g.runT || 0)) < 6 ? .12 : .45; g.quick = true; return; }
    g.nextRun = 1; g.quick = false;
    if (!nd || g.bossLv - 1 < nd.need) { g.next = g.floor; g.banner = { t: 'FLOOR ' + g.floor + ' CLEARED', s: nd ? 'Beat Boss Lv ' + nd.need + ' to reach ' + nd.name.toLowerCase() : 'Top of the Spire. Only The Kingpin is left.' }; }
    else { g.next = nf; g.banner = { t: 'FLOOR ' + g.floor + ' COMPLETE', s: 'All ' + R + ' runs done. Floor ' + nf + ' unlocked.' }; }
    g.bt = 1.4;
  }
  fireGad(k, byHand) {
    var g = this.g, G = g.gads[k]; if (g.chal && g.chal.c.noGad) return; if (g.mode === 'boss' && g.boss && g.boss.state === 'fight' && g.boss.ph === 1 && G.ch >= 1) { var sx = g.boss.sens.find(function (s) { return s.hp > 0; }); if (sx) { G.ch--; sx.hp = 0; this.sfx('boom'); this.burst(sx.x, sx.y, '#ffc23d', 14, 50); this.txt(sx.x, sx.y - 8, 'ALARM OFF', '#5be37a', 14); } return; }
    if (G.ch < 1 || g.mode !== 'hustle' || g.banner) return;
    var alive = []; g.nodes.forEach(function (n, i) { if (n.hp > 0) alive.push(i); }); if (!alive.length) return;
    G.ch--; this.sfx('boom'); if (g.tut === 3) g.tut = 4;
    if (byHand && G.id === 'fire' && g.owned.founder && !(g.fastCd > 0)) { g.fast = 60; g.fastCd = 600; g.fastN = (g.fastN || 0) + 1; this.toast("Founder's Firecracker: 2× speed for a minute."); } // PORT
    if (G.id === 'fire') {
      var c = g.nodes[alive[Math.floor(Math.random() * alive.length)]], cx = c.x, cy = c.y - 6, self = this;
      g.shake = .25; g.parts.push({ t: 'ring', x: cx, y: cy, r: 3, vr: 120, life: .22, max: .22, col: '#ffd36a' });
      for (var i = 0; i < 26; i++) { var a = Math.random() * Math.PI * 2, v = 30 + Math.random() * 60; g.parts.push({ x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, gr: 30, col: ['#ffc23d', '#ff8a2b', '#fff4d6', '#ff4d4d'][i % 4], life: .5, sz: 2 }); }
      g.nodes.forEach(function (n, i) { var dx = n.x - cx, dy = n.y - 6 - cy; if (n.hp > 0 && dx * dx + dy * dy < 26 * 26) self.hit(i, self.tapDmg() * 6 * (g.owned.gadget ? 3 : 1), false); });
    } else if (G.id === 'grab') {
      alive.sort(function () { return Math.random() - .5; }).slice(0, 5).forEach(function (i) { g.nodes[i].mark = true; });
    } else {
      var best = alive[0]; alive.forEach(function (i) { if (g.nodes[i].hp > g.nodes[best].hp) best = i; });
      this.burst(g.nodes[best].x, g.nodes[best].y - 6, '#ffc23d', 14, 50);
      this.hit(best, g.nodes[best].max * .45 * (g.owned.gadget ? 3 : 1) * (g.owned.founder ? 1.25 : 1), false); /* PORT: 3× gadget perk also on Lockpick */
    }
  }

  startChal(id, init) {
    var g = this.g, c = CHAL.find(function (x) { return x.id === id; }); if (!c || g.chal) return;
    var saved = {}; SAVE_KEYS.forEach(function (k) { saved[k] = JSON.parse(JSON.stringify(g[k])); });
    Object.assign(g, { floor: 1, maxFloor: 1, cash: 0, tapLv: 0, powLv: 0, spdLv: 0, bossLv: 1, goods: {}, cr: { dmg: 0, spd: 0, tools: 0, boots: 0, fire: 0, nose: 0 }, crewLv: [0, 0, 0, 0, 0], run: 1, nextRun: 1, favors: 0, favBought: 0, bossCd: 0, bossCdMax: 1, lvl: 1, xp: 0 });
    g.gads.forEach(function (G) { G.ch = 0; G.rt = 0; });
    g.mode = 'hustle'; g.boss = null; g.banner = null; g.fdir = 0; g.fade = 0; g.hold = null;
    g.chal = { id: id, c: c, t: 0, saved: saved };
    this.newFloor(1, false, false);
    if (init) this.state.tab = 'hustle'; else { this.toast(c.n + ': separate save started. Your real run is safe.'); this.setTab('hustle'); }
  }
  endChal(win) {
    var g = this.g, C = g.chal; if (!C) return;
    var S = C.saved; S.bossCd = Math.max(0, S.bossCd - C.t);
    SAVE_KEYS.forEach(function (k) { g[k] = S[k]; });
    g.chal = null; g.mode = 'hustle'; g.boss = null; g.banner = null; g.fdir = 0; g.fade = 0; g.hold = null;
    if (win) { g.chalDone[C.id] = 1; g.shards += 3; if (C.id === 'h6') g.crystals++; }
    g.chalRes = { ok: win, n: C.c.n, w: C.c.w, time: Math.floor(C.t / 60) + ' min' };
    this.forceUpdate();
  }
  autoCraft() {
    var g = this.g, best = null, bc = 1e99;
    RECIPES.forEach(function (r) { if (g.chal && g.chal.c.noTap && r.k === 'dmg') return; if (!recipeUnl(r, g) || recipeMaxed(r, g)) return; var cost = recipeCost(r, crL(g, r.k)), ok = cost.every(function (c) { return (g.goods[c[0]] || 0) >= c[1]; }), sum = cost.reduce(function (a, c) { return a + c[1]; }, 0); if (ok && sum < bc) { bc = sum; best = [r, cost]; } });
    if (best) { best[1].forEach(function (c) { g.goods[c[0]] -= c[1]; }); g.cr[best[0].k] = crL(g, best[0].k) + 1; g.craftedSince = true; this.toast('Lou crafted ' + best[0].n + ' Lv ' + g.cr[best[0].k] + '.'); }
  }
  isAdult() { return (this.g.age || this.props.age || 'adult') === 'adult'; }
  openSheet(it) { var eur = !!(it.founder || it.deal || it.perks || it.grant || it.amt || /€/.test(it.price || '')); if (eur && (!this.isAdult() || this.g.shopHidden)) { this.toast(this.isAdult() ? 'Real-money shop is switched off in Privacy & rights.' : 'Real-money purchases are off for players under 18.'); this.forceUpdate(); return; } this.g.sheet = { it: it, done: false, eur: eur, ok: false }; this.forceUpdate(); }
  toast(s) { this.g.toast = s; this.g.toastT = 2.6; }
  syncSet() { var g = this.g; g.mus = setGet('mus', true); g.snd = setGet('snd', true); g.vib = setGet('vib', true); g.calm = setGet('calm', false); g.bigTxt = setGet('bigTxt', false); if (this._mbus && this._ac) { this._mbus.gain.cancelScheduledValues(this._ac.currentTime); this._mbus.gain.setValueAtTime(g.mus ? .07 : 0, this._ac.currentTime); } if (this._ac && !g.mus && !g.snd && this._ac.state === 'running') this._ac.suspend(); if (this._ac && (g.mus || g.snd) && this._ac.state === 'suspended') this._ac.resume(); }
  musSched() {
    var A = this._ac, g = this.g; if (!A || g.mus === false || document.hidden) return;
    var TH = [
      { bpm: 96, root: 45, bass: [0, null, 0, null, 7, null, 0, null, 5, null, 5, null, 3, null, 7, null], lead: [12, null, 15, null, 17, 15, 12, null, 10, null, 12, null, null, null, 7, null], dr: 'k.h.s.h.k.hks.hh' },
      { bpm: 104, root: 48, bass: [0, null, 7, null, 10, null, 7, null, 5, null, 12, null, 10, null, 7, null], lead: [19, null, 17, null, 15, null, 12, null, 14, null, 15, 17, null, null, null, null], dr: 'k.h.s.hkk.h.s.hs' },
      { bpm: 112, root: 50, bass: [0, 0, 12, 0, 0, 0, 12, 0, -2, -2, 10, -2, 3, 3, 15, 3], lead: [12, null, 19, null, 17, null, 15, 14, 12, null, 10, null, 15, null, 14, null], dr: 'khs.khs.khs.khsh' },
      { bpm: 140, root: 40, bass: [0, 0, 12, 0, 0, 0, 12, 0, 1, 1, 13, 1, 0, 0, 12, 0], lead: [24, null, 22, null, 19, null, 22, null, 25, null, 24, null, 22, 19, null, null], dr: 'kskskskskshskshs' }
    ];
    var th = g.mode === 'boss' ? 3 : g.floor <= 40 ? 0 : g.floor <= 80 ? 1 : 2, T = TH[th];
    if (this._mth !== th) { this._mth = th; this._mstep = 0; this._mnext = A.currentTime + .05; }
    if (!this._mbus) { this._mbus = A.createGain(); this._mbus.gain.value = g.mus === false ? 0 : .07; this._mbus.connect(A.destination); }
    var sd = 60 / T.bpm / 4, f = function (m) { return 440 * Math.pow(2, (m - 69) / 12); }, bus = this._mbus;
    var note = function (m, at, d, type, v) { var o = A.createOscillator(), e = A.createGain(); o.type = type; o.frequency.value = f(m); e.gain.setValueAtTime(v, at); e.gain.exponentialRampToValueAtTime(.001, at + d); o.connect(e); e.connect(bus); o.start(at); o.stop(at + d + .02); };
    var hit = function (at, d, hp, v) { var n = A.createBuffer(1, Math.ceil(A.sampleRate * d), A.sampleRate), ch = n.getChannelData(0); for (var i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length); var s = A.createBufferSource(); s.buffer = n; var fl = A.createBiquadFilter(); fl.type = 'highpass'; fl.frequency.value = hp; var e = A.createGain(); e.gain.value = v; s.connect(fl); fl.connect(e); e.connect(bus); s.start(at); };
    if (this._mnext < A.currentTime) this._mnext = A.currentTime + .02;
    while (this._mnext < A.currentTime + .2) {
      var st = this._mstep % 16, bar = Math.floor(this._mstep / 16) % 4, at = this._mnext, tr = bar === 2 ? 5 : bar === 3 ? 7 : 0;
      if (T.bass[st] != null) note(T.root + T.bass[st] + tr, at, sd * 1.6, 'triangle', .9);
      if (bar % 2 === 1 && T.lead[st] != null) note(T.root + 12 + T.lead[st] + tr, at, sd * 1.8, 'square', .28);
      var dch = T.dr[st]; if (dch === 'k') note(36, at, .09, 'sine', 1); else if (dch === 's') hit(at, .08, 1200, .5); else if (dch === 'h') hit(at, .03, 6000, .25);
      this._mstep++; this._mnext += sd;
    }
  }
  sfx(k) {
    var g = this.g, now = performance.now();
    if (g.vib !== false) { /* PORT: native haptics via vibrate() */ var vz = { crit: 18, bigbreak: 30, boom: [20, 30, 40], win: [40, 40, 80], lose: 60, clear: [15, 30, 15] }[k]; if (vz) vibrate(vz); }
    if (g.snd === false) return;
    this._sl = this._sl || {}; if (this._sl[k] && now - this._sl[k] < ({ hit: 70, crew: 140, bosshit: 60 }[k] || 30)) return; this._sl[k] = now;
    try {
      var A = this._ac || (this._ac = new (window.AudioContext || window.webkitAudioContext)()); if (A.state === 'suspended') A.resume();
      var T = A.currentTime, out = A.createGain(); out.gain.value = .22; out.connect(A.destination);
      var tone = function (f0, f1, d, type, v, at) { var o = A.createOscillator(), e = A.createGain(); o.type = type || 'square'; o.frequency.setValueAtTime(f0, T + (at || 0)); o.frequency.exponentialRampToValueAtTime(Math.max(30, f1), T + (at || 0) + d); e.gain.setValueAtTime(v || .5, T + (at || 0)); e.gain.exponentialRampToValueAtTime(.001, T + (at || 0) + d); o.connect(e); e.connect(out); o.start(T + (at || 0)); o.stop(T + (at || 0) + d + .02); };
      var noise = function (d, v, hp, at) { var n = A.createBuffer(1, Math.ceil(A.sampleRate * d), A.sampleRate), ch = n.getChannelData(0); for (var i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / ch.length); var s = A.createBufferSource(); s.buffer = n; var f = A.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp || 800; var e = A.createGain(); e.gain.value = v || .4; s.connect(f); f.connect(e); e.connect(out); s.start(T + (at || 0)); };
      if (k === 'hit') { noise(.05, .35, 1800); tone(220, 120, .05, 'square', .25); }
      else if (k === 'crew') { noise(.04, .12, 2400); }
      else if (k === 'crit') { noise(.07, .5, 1200); tone(880, 440, .09, 'square', .3); }
      else if (k === 'break') { noise(.12, .45, 500); tone(660, 990, .08, 'square', .18, .03); }
      else if (k === 'bigbreak') { noise(.25, .6, 200); tone(120, 50, .25, 'triangle', .6); tone(784, 1175, .12, 'square', .2, .08); }
      else if (k === 'clear') { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, f, .09, 'square', .22, i * .07); }); }
      else if (k === 'boom') { noise(.4, .7, 80); tone(90, 35, .4, 'sine', .8); }
      else if (k === 'bosshit') { noise(.05, .3, 900); tone(160, 90, .07, 'sawtooth', .25); }
      else if (k === 'win') { [392, 523, 659, 784, 1047].forEach(function (f, i) { tone(f, f, .14, 'square', .25, i * .09); }); noise(.5, .2, 3000, .3); }
      else if (k === 'lose') { [392, 330, 262, 196].forEach(function (f, i) { tone(f, f * .97, .16, 'triangle', .35, i * .14); }); }
      else if (k === 'buy') { tone(988, 1319, .06, 'square', .2); tone(1319, 1319, .08, 'square', .18, .06); }
    } catch (e) {}
  }
  // PORT: purchases. grantItem() holds what the prototype's confirmBuy granted; real-money items
  // now go through the App Store / Google Play (src/platform/store.ts) and are granted only after
  // the store approves the payment.
  grantItem(it) {
    var g = this.g, txt = '';
    if (it.grant) return it.grant(g, this);
    if (it.perks) { it.perks.forEach(function (p) { g.owned[p] = true; }); g.gems += it.bonus || 0; return it.n + ' active forever' + (it.bonus ? ', +' + it.bonus + ' diamonds.' : '.'); }
    var B = ensureBag(g);
    if (it.founder) { g.owned.founder = true; g.gems += 3500; addBox(B, 'gold', 4); addBox(B, 'vault', 25); g.dropAt = g.founderAt = clockNow(); return 'Welcome, Founder. +3,500 diamonds, 4 Gold Boxes, 25 Vault Boxes and all Founder perks.'; }
    if (it.deal) { g.owned.deal = true; g.gems += 225; addBox(B, 'street', 20); addBox(B, 'vault', 10); return '+225 diamonds, 20 Street Boxes, 10 Vault Boxes.'; }
    if (it.id === 'kit') { addItem(B, 'id', 5); addItem(B, 'phone', 5); addItem(B, 'charm', 3); return 'Fake ID ×5, Burner Phone ×5 and Lucky Charm ×3 are in your Stash.'; }
    if (it.id === 'haul') { addBox(B, 'street', 10); addBox(B, 'vault', 2); return '10 Street Boxes and 2 Vault Boxes are in your Stash.'; }
    if (it.cost) { if (g.gems < it.cost) return ''; g.gems -= it.cost; txt = it.n + ' is in your Stash.'; var IG = { i_id: ['id', 3], i_ph: ['phone', 3], i_ch: ['charm', 2] }, BG = { i_sc: ['street', 5], i_vc: ['vault', 1] }; if (IG[it.id]) addItem(B, IG[it.id][0], IG[it.id][1]); if (BG[it.id]) addBox(B, BG[it.id][0], BG[it.id][1]); if (it.outfit) { g.ownO[it.outfit] = 1; txt = it.n + ' is in your wardrobe. Equip it on any crew member.'; } if (it.id === 'i_ts') { var d = this.crewDmg() / this.crewInt() * this.crewN() * .9 * (CAF(g.floor) / HPF(g.floor)) * this.cashMul() * 7200; g.cash += d; txt = '+' + money(d) + ' from two hours of crew work.'; } }
    else if (it.amt) { g.gems += it.amt; txt = '+' + num(it.amt) + ' diamonds added.'; }
    else if (it.id === 'starter') { g.gems += 1200; addBox(B, 'vault', 5); g.owned.starter = true; txt = '+1,200 diamonds, 5 Vault Boxes and the Lucky Sticker.'; }
    else if (it.kind === 'feat') { g.owned[it.id] = true; if (it.id === 'vip') g.gems += 100; txt = it.n + ' is active. ' + it.d; }
    else { g.owned[it.id] = true; txt = it.n + ' is in your Stash.'; }
    return txt;
  }
  isEur(it) { return !!(it.founder || it.deal || it.perks || it.grant || it.amt || /€/.test(it.price || '')); }
  iapId(it) { return it.founder ? 'founder' : it.deal ? 'deal' : it.id; }
  iapItem(id) {
    if (id === 'founder') return { founder: true, n: 'Founders Bundle' };
    if (id === 'deal') return { deal: true, n: "Lou's welcome deal" };
    var lists = [PERKDEF, PBUNDLES, PACKS, MEGA, SHOP.gems, SHOP.features.map(function (f) { return Object.assign({ kind: 'feat' }, f); }), SHOP.bundles, [SHOP.featured]];
    for (var i = 0; i < lists.length; i++) { var f = lists[i].find(function (x) { return x && x.id === id; }); if (f) return f; }
    return null;
  }
  /** Called by the store when a payment is approved. Returns true once the item is granted. */
  deliverIap(id, txid) {
    var g = this.g, it = this.iapItem(id); if (!it) return false;
    g.iapTx = g.iapTx || {}; if (txid && g.iapTx[txid]) return true;
    var wasOwned = it.perks ? it.perks.every(function (p) { return g.owned[p]; }) : (it.founder ? g.owned.founder : it.deal ? g.owned.deal : (id === 'starter' || it.kind === 'feat') ? g.owned[id] : false);
    var txt = wasOwned ? '' : this.grantItem(it);
    if (txid) g.iapTx[txid] = 1;
    this.trackSeen();
    var S = g.sheet; if (S && S.wait === id) { S.wait = null; S.done = true; S.text = txt || (it.n + ' restored.'); }
    this.forceUpdate(); return true;
  }
  confirmBuy() {
    var g = this.g, S = g.sheet, self = this; if (!S || S.wait) return; var it = S.it;
    if (this.isEur(it)) {
      var id = this.iapId(it);
      if (!storeAvailable()) { this.toast(isNative ? 'The store is not reachable right now. Try again later.' : 'Purchases work in the iOS and Android app.'); this.forceUpdate(); return; }
      S.wait = id; this.forceUpdate();
      buyIap(id).then(function (res) {
        if (S.wait !== id) return; // delivered already
        if (res === 'ok' || res === 'pending') { self.toast(res === 'pending' ? 'Waiting for approval. It arrives as soon as the store confirms.' : 'Payment done. Delivering…'); }
        else { S.wait = null; if (res !== 'cancelled') self.toast('The purchase did not go through. Nothing was charged by us.'); }
        self.forceUpdate();
      });
      return;
    }
    var txt = this.grantItem(it); if (!txt) return;
    S.done = true; S.text = txt; this.forceUpdate();
  }
  enterBoss(demo) {
    var g = this.g, max = Math.round(bossMax(g.bossLv) * (g.chal && g.chal.c.heat || 1));
    g.mode = 'boss'; g.hold = null; g.banner = null; g.fade = 0; g.fdir = 0;
    g.boss = { max: max, hp: demo ? Math.round(max * .58) : max, time: (demo ? 28 : 40) + 5 * this.tl('m5') + Math.min(20, crL(g, 'clock')), state: 'fight', fl: 0, spin: 0, sh: 0, ph: demo ? 2 : 0, sens: SENSORS.map(function (p) { return { x: p[0], y: p[1], hp: 1 }; }) };
    if (this.state && this.state.tab !== 'hustle') this.setState({ tab: 'hustle' });
  }
  leaveBoss() { this.g.mode = 'hustle'; this.g.boss = null; this.g.hold = null; }
  update(dt) {
    if (this.g.calm) { this.g.shake = 0; this.g.stop = 0; }
    var g = this.g, self = this; if (g.stop > 0) { g.stop -= dt; dt *= .15; } g.t += dt;
    var cnNow = this.crewN(); if (!g.chal && cnNow > (g.crewSeen || 0)) { g.crewSeen = cnNow; this.toast(CREW[cnNow - 1].n + ' the ' + CREW[cnNow - 1].role.toLowerCase() + ' joins your crew!'); this.sfx('win'); var nc = g.crew[cnNow - 1]; if (nc) { nc.x = 8; nc.y = 150; } }
    if (!g.chal) { if (g.mode === 'hustle') { g.intelAcc += dt; if (g.intelAcc >= 60) { g.intelAcc -= 60; if (this.addIntel(1)) this.txt(65, 40, '+1 INTEL', '#6fd3ff', 14); } } if (g.intelBank > 0) { var mv = this.addIntel(Math.min(g.intelBank, 50 * dt + 1)); g.intelBank -= mv; } }
    if (g.dc == null || g.cash < g.dc) g.dc = g.cash; else g.dc += (g.cash - g.dc) * Math.min(1, dt * 5);
    g.ambT = (g.ambT || 0) - dt;
    if (g.ambT <= 0 && g.mode === 'hustle') { g.ambT = .3; var did = this.dist().id, R = Math.random;
      if (did === 'alley') { g.parts.push({ t: 'dust', x: 68 + R() * 4, y: 142, vx: 3, vy: -9, gr: 0, r: 1.5, vr: 4, life: 1.8, max: 1.8, col: 'rgb(210,210,225)', a: .22 }); var pz = [[98, 64], [40, 120], [108, 128]][Math.floor(R() * 3)]; g.parts.push({ t: 'ripple', x: pz[0] + R() * 10 - 5, y: pz[1], r: 0, vr: 10, life: .6, max: .6, col: '#8fa8d8', a: .7 }); }
      else if (did === 'rooftop') { [[35, 57], [103, 103]].forEach(function (v) { if (R() < .6) g.parts.push({ t: 'dust', x: v[0] + R() * 6 - 3, y: v[1] - 6, vx: 4, vy: -10, gr: 0, r: 1.5, vr: 5, life: 1.6, max: 1.6, col: 'rgb(200,210,230)', a: .2 }); }); var pz2 = [[98, 52], [40, 108]][Math.floor(R() * 2)]; g.parts.push({ t: 'ripple', x: pz2[0] + R() * 8 - 4, y: pz2[1], r: 0, vr: 9, life: .6, max: .6, col: '#8fa8d8', a: .6 }); }
      else if (did === 'docks') { if (R() < .08 && !g.parts.some(function (p) { return p.t === 'gull'; })) g.parts.push({ t: 'gull', x: -6, y: 6 + R() * 10, vx: 22 + R() * 10, vy: 0, gr: 0, life: 8, ph: R() * 2 }); }
      else if (did === 'casino') { g.parts.push({ t: 'px', x: 8 + R() * 114, y: 34 + R() * 120, vx: 0, vy: 0, gr: 0, life: .5, max: .5, col: '#fff4d6', sz: 1 }); }
    }
    if (g.shake > 0) g.shake -= dt; if (g.freeCd > 0) g.freeCd = Math.max(0, g.freeCd - dt); if (g.bossCd > 0) g.bossCd = Math.max(0, g.bossCd - dt); if (!this.tr('c3')) { g.tipT -= dt; if (g.tipT <= 0) { g.tipT = 1800; var pool = TIERS.slice(0, lootIdx(g.maxFloor) + 2).filter(function (k) { return k !== g.tip; }); g.tip = pool[Math.floor(Math.random() * pool.length)]; this.toast('New Hot Tip: ' + INFO[g.tip].n + ' drops ×2.'); } } if (g.toastT > 0) { g.toastT -= dt; if (g.toastT <= 0) g.toast = null; } g.buff = Math.max(0, g.buff - dt);
    bagTick(g.bag, dt); if (g.fast > 0) g.fast = Math.max(0, g.fast - dt); if (g.fastCd > 0) g.fastCd = Math.max(0, g.fastCd - dt); // PORT: Stash timers, Founder's Firecracker
    if (this.live && g.owned.founder) { g.dropT = (g.dropT || 0) - dt; if (g.dropT <= 0) { g.dropT = 5; var nd = supplyDrops(g, g.bag, clockNow()); if (nd) { g.dropsGot = (g.dropsGot || 0) + nd; this.toast('Supply drop' + (nd > 1 ? ' ×' + nd : '') + ': +' + 20 * nd + ' diamonds, ' + nd + ' Street Box' + (nd > 1 ? 'es' : '') + ', ' + nd + ' Fake ID.'); this.trackSeen(); } } }
    g.gads.forEach(function (G) { var mx = self.gadMax(G.id); if (G.ch < mx) { G.rt += dt * (g.owned.founder ? 1.1 : 1); if (G.rt >= G.rec) { G.ch++; G.rt = 0; } } else G.rt = 0; });
    if (g.chal) { var CC = g.chal.c; g.chal.t += dt;
      if ((CC.floor && g.maxFloor >= CC.floor) || (CC.boss && g.bossLv - 1 >= CC.boss)) { this.endChal(true); return; }
      if (CC.time && g.chal.t > CC.time) { this.endChal(false); return; } }
    if (this.tr('b8')) { g.acT += dt; if (g.acT > 6) { g.acT = 0; this.autoCraft(); } }
    if (g.mode === 'hustle' && !g.banner && !g.fdir) {
      g.nShard -= dt; g.nLucky -= dt; if (bagOn(g.bag, 'charm') && g.nLucky > 66) g.nLucky = nextGap(30); // PORT: Lucky Charm
      var alv = g.nodes.filter(function (n) { return n.hp > 0; });
      if (g.nShard <= 0 && alv.length) { g.nShard = nextGap(600) / (1 + .1 * this.tl('b7')) / (1 + .04 * crL(g, 'magnet')); var an = alv[Math.floor(Math.random() * alv.length)]; this.addShard(an.x, an.y - 24, 1); }
      if (g.nLucky <= 0) { g.nLucky = bagOn(g.bag, 'charm') ? nextGap(30) : nextGap(900) / (1 + .1 * this.tl('c8')) / (1 + .05 * crL(g, 'map')); var lk = TIERS[lootIdx(g.floor)], amt = 10 + Math.floor(Math.random() * 21); g.goods[lk] = (g.goods[lk] || 0) + amt; this.toast('Lucky find! +' + amt + ' ' + INFO[lk].n.toLowerCase() + '.'); }
    }
    if (g.mode === 'hustle') {
      var hd = g.fast > 0 ? dt * 2 : dt; // PORT: Founder's Firecracker, 2× speed
      var fire = g.gads[0]; if (fire.ch >= this.gadMax('fire') && Math.random() < dt * .08) this.fireGad(0); if (g.owned.auto) g.gads.forEach(function (G, k) { if (G.ch >= self.gadMax(G.id)) self.fireGad(k); });
      if (!g.banner && !g.fdir) {
        g.crew.forEach(function (c, k) { if (g.chal && g.chal.c.noCrew) return; if (k >= self.crewN()) return;
          var n = g.nodes[c.tgt];
          if (!n || n.hp <= 0) { c.tgt = self.pick(c, k); n = g.nodes[c.tgt]; if (n) c.side = c.x < n.x ? -1 : 1; }
          if (!n) return;
          var tx = n.x + c.side * (n.big ? 17 : 9), ty = n.y, dx = tx - c.x, dy = ty - c.y, d = Math.hypot(dx, dy);
          var of = g.outfit[k]; if (of === 'bomb') { c.bt = (c.bt || 0) + dt; if (c.bt > 40) { c.bt = 0; g.gads[0].ch++; self.fireGad(0); } }
          if (d > 1.5) { var sp = 34 * (of === 'track' ? 1.25 : 1) * (1 + 0.1 * self.tl('b2')) * (1 + .01 * (g.crewLv[4] || 0)) * hd; c.x += dx / d * Math.min(sp, d); c.y += dy / d * Math.min(sp, d); c.walk += dt; c.mv = .12; c.dir = dx > 0 ? 1 : -1; }
          else { c.dir = -c.side; c.cd -= hd; if (c.cd <= 0) { c.cd = self.crewInt(); c.sw = .14; self.hit(c.tgt, self.crewDmg() * (of === 'lock' && (n.t === 'safe' || n.t === 'gold') ? 3 : 1), false, k); } }
          if (c.sw > 0) c.sw -= dt; if (c.mv > 0) c.mv -= dt;
        });
        if (g.hold) { g.hcd -= hd; if (g.hcd <= 0) { g.hcd = .16 / (1 + g.cr.spd * 0.05) / (1 + 0.1 * this.tl('m2')); var i = this.nearest(g.hold.x, g.hold.y); if (i >= 0) this.hit(i, this.tapDmg(), true); } }
      }
    } else if (g.boss && g.boss.state === 'fight') {
      var B = g.boss; if (B.lh != null && B.hp < B.lh && g.hold) { for (var q4 = 0; q4 < 5; q4++) { var an4 = Math.random() * Math.PI * 2, v4 = 50 + Math.random() * 70; g.parts.push({ t: 'spark', x: g.hold.x, y: g.hold.y, vx: Math.cos(an4) * v4, vy: Math.sin(an4) * v4, gr: 200, life: .25, col: Math.random() < .5 ? '#ffd36a' : '#ff8a2b' }); } g.parts.push({ t: 'ring', x: g.hold.x, y: g.hold.y, r: 2, vr: 70, life: .15, max: .15, col: '#ffffff' }); } B.lh = B.hp; B.time -= dt; B.spin += dt * .4; if (B.fl > 0) B.fl -= dt; if (B.sh > 0) B.sh -= dt;
      if (B.ph === 0 && B.hp <= B.max * .65) { B.ph = 1; B.hp = Math.round(B.max * .65); this.sfx('crit'); this.toast('Lock cracked. Kill the alarm: tap the 3 red sensors or fire a gadget.'); }
      if (B.ph === 1 && B.sens.every(function (s) { return s.hp <= 0; })) { B.ph = 2; this.sfx('clear'); this.toast('Alarm dead. Whole crew on the vault door!'); }
      if (B.ph === 2) { var cdm = this.crewDmg() / this.crewInt() * this.crewN() * Math.pow(1.06, crL(g, 'drill')) * this.heistMul() * dt; B.hp -= cdm; B.cAcc = (B.cAcc || 0) + dt; if (B.cAcc > .35) { B.cAcc = 0; B.fl = .04; this.burst(65 + (Math.random() - .5) * 60, 140, '#c4c8d4', 3, 30); } }
      if (B.ph === 1 && g.hold) { var hs = null; B.sens.forEach(function (s) { var ex = g.hold.x - s.x, ey = g.hold.y - s.y; if (s.hp > 0 && ex * ex + ey * ey < 14 * 14) hs = s; }); if (hs) { g.hcd -= dt; if (g.hcd <= 0) { g.hcd = .16; hs.hp -= .25; this.sfx('hit'); this.burst(hs.x, hs.y, '#ff4d4d', 4, 30); if (hs.hp <= 0) { this.sfx('break'); this.txt(hs.x, hs.y - 8, 'ALARM OFF', '#5be37a', 14); } } } }
      if (g.hold && B.ph !== 1) { g.hcd -= dt; var dx2 = g.hold.x - 65, dy2 = g.hold.y - 94; if (g.hcd <= 0 && dx2 * dx2 + dy2 * dy2 < 44 * 44) { g.hcd = .16 / (1 + g.cr.spd * 0.05) / (1 + 0.1 * this.tl('m2')); var crit = Math.random() < .1 + .01 * crL(g, 'grip'), dm = this.tapDmg() * this.heistMul() * Math.pow(1.06, crL(g, 'drill')) * (1 + 0.2 * this.tl('m4')) * (g.chalDone.h2 ? 1.05 : 1) * (crit ? 3 : 1); B.hp -= dm; this.sfx('bosshit'); B.fl = .06; B.sh = .1; B.spin += .15; this.burst(g.hold.x, g.hold.y, crit ? '#ffc23d' : '#c4c8d4', 4, 40); this.txt(g.hold.x, g.hold.y - 10, (crit ? 'CRIT ' : '-') + num(dm), crit ? '#ffb43a' : '#f2e9d8', crit ? 24 : 18); } }
      if (B.hp <= 0) { this.sfx('win'); B.hp = 0; B.state = 'won'; g.hold = null; g.cash += bossCash(g.bossLv) * (this.tr('m8') ? 2 : 1); g.gems += 50 * (this.tr('m8') ? 2 : 1); if (!g.chal) g.shards += 2; if (!g.chal) { g.intel = Math.max(0, g.intel - intelNeed(g.bossLv)); g.delivered = 0; g.craftedSince = false; } g.bossCd = g.bossCdMax = BCD[g.bossLv - 1] * 60; g.bossLv++; g.shake = .4; for (var q = 0; q < 40; q++) { var a = Math.random() * Math.PI * 2, v = 30 + Math.random() * 70; g.parts.push({ x: 65, y: 94, vx: Math.cos(a) * v, vy: Math.sin(a) * v, gr: 60, col: ['#ffc23d', '#5be37a', '#fff4d6'][q % 3], life: .9, sz: 2 }); } }
      else if (B.time <= 0) { this.sfx('lose'); B.time = 0; B.state = 'lost'; g.hold = null; g.bossCd = g.bossCdMax = 300; }
    }
    g.nodes.forEach(function (n) { if (n.fl > 0) n.fl -= dt; if (n.sh > 0) n.sh -= dt; if (n.sq > 0) n.sq -= dt; if (n.sp != null && n.sp < 1.2) { var was = n.sp; n.sp += dt * 2.6; if (was < .37 && n.sp >= .37 && n.hp > 0) g.parts.push({ t: 'dust', x: n.x, y: n.y, r: 2, vr: 16, life: .3, max: .3, col: 'rgb(190,180,170)', a: .3 }); } });
    if (g.boss && g.boss.state === 'won') { var BW = g.boss; BW.op = Math.min(1.2, (BW.op || 0) + dt * .8); if (BW.op > .35 && Math.random() < dt * 25) g.parts.push({ t: 'coin', x: 65 + Math.random() * 20 - 10, y: 94, vx: Math.random() * 90 - 45, vy: -90 - Math.random() * 50, gr: 260, fy: 140 + Math.random() * 20, age: 0, life: 2.4, tx: 40, ty: -14, ph: Math.random() * 4 }); }
    g.parts = g.parts.filter(function (p) {
      p.life -= dt;
      if ((p.t === 'coin' || p.t === 'fly') && (p.age += dt) > .45) { var kk = Math.min(1, dt * 8); p.x += (p.tx - p.x) * kk; p.y += (p.ty - p.y) * kk; return p.life > 0 && Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > 5; }
      if (p.t === 'dust' || p.t === 'ring' || p.t === 'ripple') p.r += p.vr * dt;
      p.x += (p.vx || 0) * dt; p.y += (p.vy || 0) * dt; p.vy = (p.vy || 0) + (p.gr || 0) * dt;
      if (p.fy != null && p.y > p.fy && p.vy > 0) { p.y = p.fy; p.vy *= -.35; p.vx *= .55; if (Math.abs(p.vy) < 12) { p.vy = 0; p.gr = 0; } }
      return p.life > 0;
    });
    if (g.parts.length > 600) g.parts.splice(0, g.parts.length - 600);
    g.texts = g.texts.filter(function (t) { t.y -= 16 * dt; t.life -= dt; return t.life > 0; });
    g.rain.forEach(function (d) { d.y += d.s * dt; d.x -= d.s * .25 * dt; if (d.y > H) { d.y = -4; d.x = Math.random() * (W + 30); } });
    if (g.banner) { g.bt -= dt; if (g.bt <= 0 && !g.fdir) { g.fdir = 1; } }
    var fs = g.quick ? 6 : 3.5; if (g.fdir === 1) { g.fade += dt * fs; if (g.fade >= 1) { g.fade = 1; g.fdir = -1; g.banner = null; g.run = g.nextRun || 1; this.newFloor(g.next, false, false); } }
    else if (g.fdir === -1) { g.fade -= dt * fs; if (g.fade <= 0) { g.fade = 0; g.fdir = 0; } }
  }
  pick(c, k) {
    var g = this.g, best = -1, bd = 1e9;
    g.nodes.forEach(function (n, i) { if (n.hp <= 0) return; var d = Math.hypot(n.x - c.x, n.y - c.y); g.crew.forEach(function (o, j) { if (j !== k && o.tgt === i) d += 40; }); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  nearest(x, y) { var best = -1, bd = 1e9; this.g.nodes.forEach(function (n, i) { if (n.hp <= 0) return; var rr = n.big ? 22 : 16, dx = n.x - x, dy = n.y - (n.big ? 16 : 8) - y, d = dx * dx + dy * dy; if (d < rr * rr && d < bd) { bd = d; best = i; } }); return best; }
  draw() {
    var c = this.ctx; if (!c) return; var g = this.g, dpr = this.dpr, self = this;
    var sx = g.shake > 0 ? Math.round(Math.random() * 2 - 1) : 0, sy = g.shake > 0 ? Math.round(Math.random() * 2 - 1) : 0;
    c.setTransform(SC * dpr, 0, 0, SC * dpr, sx * SC * dpr, sy * SC * dpr); c.imageSmoothingEnabled = false;
    var boss = g.mode === 'boss', D = this.dist(), key = boss ? 'boss' : D.id + (g.golden ? 'g' : '');
    if (!this.gcache[key]) this.gcache[key] = ground(boss ? 'boss' : D.id, !boss && g.golden);
    c.drawImage(this.gcache[key], 0, 0);
    this.ambient(c, boss ? 'boss' : D.id);
    if (!boss) {
      var ents = [];
      g.nodes.forEach(function (n) { if (n.hp > 0) ents.push({ y: n.y, n: n }); });
      var cN0 = self.crewN(); g.crew.forEach(function (m, k) { if (k < cN0) ents.push({ y: m.y, m: m }); });
      ents.sort(function (a, b) { return a.y - b.y; });
      ents.forEach(function (e) {
        if (e.n) self.drawNode(c, e.n);
        else { var m = e.m, st8 = Math.floor(m.walk * 8) % 2; drawChar(c, CREW[m.k].id, m.x, m.y - (m.mv > 0 && st8 ? 1 : 0), { of: g.outfit[m.k], dir: m.dir, step: st8, sw: m.sw > 0 });
          if (m.sw > 0) { var pr = 1 - m.sw / .14, cxs = m.x + m.dir * 4, cys = m.y - 11; c.fillStyle = '#ffffff'; for (var q3 = 0; q3 < 5; q3++) { var an3 = -1.9 + pr * 2.2 - q3 * .22; c.globalAlpha = (1 - q3 / 5) * .8; c.fillRect(Math.round(cxs + Math.cos(an3) * 8 * m.dir), Math.round(cys + Math.sin(an3) * 8), 1, 1); } c.globalAlpha = 1; } }
      });
    } else this.drawVault(c);
    this.drawParts(c);
    if (D.id !== 'casino' && !boss) { c.fillStyle = 'rgba(170,200,255,.32)'; g.rain.forEach(function (d) { c.fillRect(Math.round(d.x), Math.round(d.y), 1, 3); }); }
    if (g.hold) {
      var hx = Math.round(g.hold.x), hy = Math.round(g.hold.y), s = 8 + (Math.floor(g.t * 8) % 2);
      c.fillStyle = '#ffb43a';
      [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (q) { c.fillRect(hx + q[0] * s - (q[0] > 0 ? 2 : 0), hy + q[1] * s - (q[1] > 0 ? 0 : 0), 3, 1); c.fillRect(hx + q[0] * s - (q[0] > 0 ? 0 : 0), hy + q[1] * s - (q[1] > 0 ? 2 : 0), 1, 3); });
    }
    if (g.fade > 0) { var ef = g.fade < .5 ? 2 * g.fade * g.fade : 1 - Math.pow(-2 * g.fade + 2, 2) / 2, dh = Math.round(ef * (H + 8)) - 8; c.fillStyle = '#2e333d'; c.fillRect(-2, -2, W + 4, dh + 2); for (var yy = dh - 1; yy > -4; yy -= 5) { c.fillStyle = '#1c2028'; c.fillRect(-2, yy, W + 4, 1); c.fillStyle = '#4a515e'; c.fillRect(-2, yy + 1, W + 4, 1); } c.fillStyle = '#120e18'; c.fillRect(-2, dh, W + 4, 2); for (var xx = -2; xx < W + 4; xx += 8) { c.fillStyle = '#ffb43a'; c.fillRect(xx, dh + 2, 4, 3); c.fillStyle = '#1a1a1e'; c.fillRect(xx + 4, dh + 2, 4, 3); } c.fillStyle = '#c4c8d4'; c.fillRect(W / 2 - 6, dh - 4, 12, 2); }
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    g.texts.forEach(function (t) { c.font = Math.round(t.size * (1 + Math.max(0, t.life - .58) * 4)) + 'px VT323, monospace'; c.globalAlpha = Math.min(1, t.life * 2.5); c.fillStyle = '#000'; c.fillText(t.s, t.x * SC + 2, t.y * SC + 2); c.fillStyle = t.col; c.fillText(t.s, t.x * SC, t.y * SC); });
    c.globalAlpha = 1;
  }
  drawParts(c) {
    var g = this.g;
    g.parts.forEach(function (p) {
      var a = p.max ? Math.max(0, p.life / p.max) : 1;
      if (p.t === 'chunk') { c.globalAlpha = Math.min(1, p.life * 3); c.drawImage(p.img, p.sx, p.sy, p.sw, p.sh, Math.round(p.x), Math.round(p.y), p.sw * p.s, p.sh * p.s); c.globalAlpha = 1; }
      else if (p.t === 'coin') { var f = Math.floor(g.t * 12 + p.ph) % 4, w = [4, 2, 1, 2][f], X = Math.round(p.x) - (w >> 1), Y = Math.round(p.y); c.fillStyle = '#120e18'; c.fillRect(X - 1, Y - 1, w + 2, 6); c.fillStyle = f === 2 ? '#c4881a' : '#ffc23d'; c.fillRect(X, Y, w, 4); if (w > 2) { c.fillStyle = '#fff4d6'; c.fillRect(X, Y, 1, 2); } }
      else if (p.t === 'fly') { c.drawImage(p.img, Math.round(p.x - p.img.width / 2), Math.round(p.y - p.img.height / 2)); }
      else if (p.t === 'dust') { c.globalAlpha = (p.a || .5) * a; oval(c, p.x, p.y, Math.max(1, Math.round(p.r)), Math.max(1, Math.round(p.r * .6)), p.col); c.globalAlpha = 1; }
      else if (p.t === 'ring' || p.t === 'ripple') { c.globalAlpha = a * (p.a || 1); c.fillStyle = p.col; var nn = p.t === 'ring' ? 12 : 14; for (var i = 0; i < nn; i++) { var an = i / nn * Math.PI * 2; c.fillRect(Math.round(p.x + Math.cos(an) * p.r), Math.round(p.y + Math.sin(an) * p.r * (p.t === 'ripple' ? .35 : 1)), 1, 1); } c.globalAlpha = 1; }
      else if (p.t === 'spark') { c.fillStyle = p.col; c.fillRect(Math.round(p.x), Math.round(p.y), 1, 1); c.fillRect(Math.round(p.x - p.vx * .02), Math.round(p.y - p.vy * .02), 1, 1); }
      else if (p.t === 'gull') { var fl = Math.floor(g.t * 6 + p.ph) % 2, X2 = Math.round(p.x), Y2 = Math.round(p.y); c.fillStyle = '#e8e4dc'; c.fillRect(X2, Y2, 1, 1); c.fillRect(X2 - 1, Y2 - fl, 1, 1); c.fillRect(X2 + 1, Y2 - fl, 1, 1); c.fillRect(X2 - 2, Y2 - 1 + fl, 1, 1); c.fillRect(X2 + 2, Y2 - 1 + fl, 1, 1); }
      else { c.globalAlpha = p.max ? Math.min(1, a * 2) : 1; c.fillStyle = p.col; c.fillRect(Math.round(p.x), Math.round(p.y), p.sz || 1, p.sz || 1); c.globalAlpha = 1; }
    });
  }
  ambient(c, id) {
    var g = this.g, t = g.t, i;
    if (id === 'alley') {
      var on = Math.floor(t * 4) % 11 !== 0;
      c.fillStyle = on ? '#ff8fc4' : '#5a2a40'; c.fillRect(70, 2, 15, 1); c.fillRect(70, 6, 15, 1); c.fillRect(70, 2, 1, 5); c.fillRect(84, 2, 1, 5);
      if (on) { c.fillStyle = '#ff5fa8'; c.fillRect(73, 4, 2, 1); c.fillRect(77, 4, 2, 1); c.fillRect(81, 4, 1, 1); }
    } else if (id === 'casino') {
      for (var a = 4; a < W - 10; a += 15) for (i = 0; i < 6; i++) { c.fillStyle = (i + Math.floor(t * 6)) % 2 ? '#ffc23d' : '#5a0a1a'; c.fillRect(a + i * 2, 5, 1, 1); }
    } else if (id === 'docks') {
      c.fillStyle = '#4a7ab0'; for (i = 0; i < 6; i++) c.fillRect(119 + ((i * 3 + Math.floor(t * 3)) % 10), 30 + ((i * 29 + Math.floor(t * 10)) % (H - 34)), 2, 1);
    } else if (id === 'rooftop') {
      if (Math.floor(t * 1.5) % 2) { c.fillStyle = '#ff4d4d'; c.fillRect(40, 5, 1, 1); c.fillRect(92, 6, 1, 1); }
    } else if (id === 'boss') {
      var al = (Math.sin(t * 5) + 1) / 2;
      c.fillStyle = 'rgba(255,77,77,' + (0.4 + al * 0.6) + ')'; c.fillRect(6, 8, 4, 4); c.fillRect(W - 10, 8, 4, 4);
      c.fillStyle = 'rgba(255,77,77,' + (al * .08) + ')'; c.fillRect(0, 0, W, H);
    }
    if (g.golden && id !== 'boss') { c.fillStyle = '#fff4d6'; for (i = 0; i < 5; i++) { var k = Math.floor(t * 3) + i * 37; c.fillRect((k * 53) % W, 30 + (k * 31) % (H - 30), 1, 1); } }
  }
  drawNode(c, n) {
    if (n.sp != null && n.sp < 0) return;
    var b = spr(n.t), g = this.g, s = n.big ? 2 : 1, ox = n.sh > 0 ? (Math.floor(g.t * 40) % 2 ? 1 : -1) : 0, k0 = n.sp == null ? 1 : Math.min(1, n.sp), yo = -Math.round((1 - eob(k0)) * 28),
      q = (n.sq > 0 ? Math.sin(n.sq / .14 * Math.PI) * .16 : 0) + (n.big || n.t === 'duffel' ? Math.sin(g.t * 3 + n.x) * .03 : 0),
      dw = Math.round(b.W * s * (1 + q)), dh = Math.round(b.H * s * (1 - q)), X = n.x - Math.floor(dw / 2) + ox, Y = n.y - Math.round(b.bot * s * (1 - q)) + yo, T = Y + Math.round(b.top * s * (1 - q)), pct = n.hp / n.max;
    oval(c, n.x, n.y + 1, Math.max(2, Math.round(9 * s * (1 + yo / 40))), 2 * s, 'rgba(0,0,0,.45)');
    if (n.t === 'duffel') { var a = .25 + (Math.sin(g.t * 4) + 1) * .12; oval(c, n.x, n.y - 2, 11 * s, 4 * s, 'rgba(91,227,122,' + a + ')'); }
    if (n.big) { var a2 = .18 + (Math.sin(g.t * 3) + 1) * .08; oval(c, n.x, n.y, 20, 5, 'rgba(255,194,61,' + a2 + ')'); }
    if (n.mark) { c.globalAlpha = .55 + (Math.floor(g.t * 6) % 2) * .45; c.drawImage(b.g, X - s, Y - s, (b.W + 2) * s, (b.H + 2) * s); c.globalAlpha = 1; }
    c.drawImage(n.fl > 0 ? b.w : b.n, X, Y, dw, dh);
    c.fillStyle = '#0b0a12';
    if (pct < .66) { c.fillRect(X + 6 * s, T + 6 * s, s, 2 * s); c.fillRect(X + 7 * s, T + 8 * s, s, 2 * s); c.fillRect(X + 8 * s, T + 10 * s, 2 * s, s); c.fillRect(X + 10 * s, T + 11 * s, s, s); }
    if (pct < .33) { c.fillRect(X + 11 * s, T + 4 * s, s, 2 * s); c.fillRect(X + 12 * s, T + 6 * s, 2 * s, s); c.fillRect(X + 4 * s, T + 10 * s, 2 * s, s); c.fillRect(X + 5 * s, T + 11 * s, s, 2 * s); c.fillRect(X + 13 * s, T + 9 * s, s, 2 * s); }
    if (n.mark) { c.fillStyle = '#120e18'; c.fillRect(n.x - 2, T - 10, 5, 7); c.fillStyle = '#ffc23d'; c.fillRect(n.x - 1, T - 9, 3, 1); c.fillRect(n.x - 1, T - 7, 3, 1); c.fillRect(n.x - 1, T - 5, 3, 1); c.fillRect(n.x, T - 10, 1, 7); }
    var bw = n.big ? 26 : 16;
    if (pct < 1 || n.big) { c.fillStyle = '#000'; c.fillRect(n.x - bw / 2, T - 4, bw, 3); c.fillStyle = pct > .5 ? '#5be37a' : pct > .25 ? '#ffb43a' : '#ff4d4d'; c.fillRect(n.x - bw / 2 + 1, T - 3, Math.max(1, Math.round((bw - 2) * pct)), 1); }
  }
  drawVault(c) {
    var g = this.g, B = g.boss, cx = 65 + (B.sh > 0 ? (Math.floor(g.t * 40) % 2 ? 1 : -1) : 0), cy = 94, i, pct = B.hp / B.max;
    oval(c, cx, cy + 44, 36, 4, 'rgba(0,0,0,.5)');
    c.fillStyle = '#120e18'; c.fillRect(cx - 47, cy - 47, 94, 94); c.fillStyle = '#3a3542'; c.fillRect(cx - 46, cy - 46, 92, 92); c.fillStyle = '#2a2533'; c.fillRect(cx - 44, cy - 44, 88, 88);
    [[-41, -41], [37, -41], [-41, 37], [37, 37]].forEach(function (p) { c.fillStyle = '#6a7080'; c.fillRect(cx + p[0], cy + p[1], 4, 4); c.fillStyle = '#c4c8d4'; c.fillRect(cx + p[0], cy + p[1], 2, 2); });
    var won = B.state === 'won', op = B.op || 0;
    if (!won) { this.drawBoss(c, cx, cy, pct); if (B.ph === 1) { var bl = Math.sin(g.t * 12) > 0; B.sens.forEach(function (s) { if (s.hp <= 0) { c.fillStyle = '#1a2a1f'; c.fillRect(s.x - 4, s.y - 4, 8, 8); c.fillStyle = '#5be37a'; c.fillRect(s.x - 1, s.y - 1, 2, 2); return; } glow(c, s.x, s.y, 12, '255,60,60', bl ? .5 : .2); c.fillStyle = '#000'; c.fillRect(s.x - 5, s.y - 5, 10, 10); c.fillStyle = bl ? '#ff4d4d' : '#a32a2a'; c.fillRect(s.x - 4, s.y - 4, 8, 8); c.fillStyle = '#ffd0d0'; c.fillRect(s.x - 2, s.y - 3, 2, 2); c.fillStyle = '#000'; c.fillRect(s.x - 4, s.y + 5, Math.round(8 * s.hp), 1); }); } return; }
    if (won) { disc(c, cx, cy, 41, '#0e0c14'); disc(c, cx, cy, 38, '#1a1205'); glow(c, cx, cy, 44, '255,194,61', .55 * Math.min(1, op * 2)); for (var gb = 0; gb < 3; gb++) for (var gx = 0; gx < 4 - gb; gx++) { c.fillStyle = '#7a5a12'; c.fillRect(cx - 14 + gb * 4 + gx * 8, cy + 14 - gb * 5, 8, 5); c.fillStyle = '#ffc23d'; c.fillRect(cx - 13 + gb * 4 + gx * 8, cy + 14 - gb * 5, 6, 3); c.fillStyle = '#fff4d6'; c.fillRect(cx - 13 + gb * 4 + gx * 8, cy + 14 - gb * 5, 2, 1); } for (var gs = 0; gs < 6; gs++) { c.fillStyle = '#2c8a45'; c.fillRect(cx - 18 + gs * 6, cy - 4 - (gs % 2) * 3, 5, 3); c.fillStyle = '#5be37a'; c.fillRect(cx - 18 + gs * 6, cy - 4 - (gs % 2) * 3, 5, 1); }
      c.save(); var hinge = cx - 41, sxs = Math.max(.06, Math.cos(Math.min(1, op) * 1.45)); c.translate(hinge, 0); c.scale(sxs, 1); c.translate(-hinge, 0); }
    disc(c, cx, cy, 41, '#0e0c14'); disc(c, cx, cy, 40, '#4a4f5c'); disc(c, cx, cy, 37, '#8a90a0'); disc(c, cx, cy, 35, '#6a7080'); disc(c, cx, cy, 27, '#5a6070');
    for (i = 0; i < 16; i++) { var a = i / 16 * Math.PI * 2, bx = Math.round(cx + Math.cos(a) * 31), by = Math.round(cy + Math.sin(a) * 31); c.fillStyle = '#2a2e38'; c.fillRect(bx, by + 1, 2, 2); c.fillStyle = '#c4c8d4'; c.fillRect(bx, by, 2, 2); }
    c.fillStyle = '#d6dae4'; for (i = 0; i < 14; i++) { var a2 = Math.PI * (1.05 + i * .035); c.fillRect(Math.round(cx + Math.cos(a2) * 38), Math.round(cy + Math.sin(a2) * 38), 1, 1); }
    for (i = 0; i < 4; i++) { var an = B.spin + i * Math.PI / 2, d; for (d = 8; d <= 22; d++) { c.fillStyle = '#2a2e38'; c.fillRect(Math.round(cx + Math.cos(an) * d), Math.round(cy + Math.sin(an) * d) + 1, 2, 2); c.fillStyle = '#c4c8d4'; c.fillRect(Math.round(cx + Math.cos(an) * d), Math.round(cy + Math.sin(an) * d), 2, 2); } c.fillStyle = '#120e18'; c.fillRect(Math.round(cx + Math.cos(an) * 24) - 2, Math.round(cy + Math.sin(an) * 24) - 2, 5, 5); c.fillStyle = '#ffc23d'; c.fillRect(Math.round(cx + Math.cos(an) * 24) - 1, Math.round(cy + Math.sin(an) * 24) - 1, 3, 3); }
    disc(c, cx, cy, 9, '#2a2e38'); disc(c, cx, cy, 7, '#a0a6b4'); disc(c, cx, cy, 3, '#3a3f4a');
    var cracks = [[[-6, -12], [-10, -18], [-9, -24], [-14, -30]], [[8, 6], [14, 9], [17, 16], [24, 18]], [[-7, 9], [-12, 14], [-18, 15], [-22, 22]], [[10, -8], [16, -14], [22, -13], [27, -20]], [[0, 12], [2, 20], [-1, 27], [1, 33]], [[-12, -2], [-20, -4], [-26, 1], [-32, -1]]];
    var nc = Math.floor((1 - pct) * 7); c.fillStyle = '#0b0a12';
    for (i = 0; i < Math.min(nc, cracks.length); i++) { var pts = cracks[i]; for (var j = 0; j < pts.length - 1; j++) { var p0 = pts[j], p1 = pts[j + 1]; for (var s = 0; s <= 6; s++) c.fillRect(Math.round(cx + p0[0] + (p1[0] - p0[0]) * s / 6), Math.round(cy + p0[1] + (p1[1] - p0[1]) * s / 6), 1, 1); } }
    if (B.fl > 0) { c.globalAlpha = .45; disc(c, cx, cy, 40, '#ffffff'); c.globalAlpha = 1; }
    if (won) c.restore();
    var self = this; var cN = this.crewN(); CREW.forEach(function (C, k) { if (k >= cN) return; drawChar(c, C.id, [9, 22, 108, 121, 35][k], 166 - (won ? Math.round(Math.abs(Math.sin(g.t * 8 + k)) * 3) : 0), { of: g.outfit[k], dir: k > 1 ? -1 : 1, tool: false }); });
  }
  drawBoss(c, cx, cy, pct) {
    var g = this.g, B = g.boss, src = BART[Math.min(g.bossLv, 36) - 1], i;
    this.bimg = this.bimg || {};
    var im = this.bimg[src]; if (!im) { im = this.bimg[src] = new Image(); im.src = src; }
    var S = 92, x0 = cx - S / 2, y0 = cy - S / 2 - 6, lunge = B.state === 'lost' ? Math.round(Math.sin(g.t * 10) * 2) : 0;
    oval(c, cx, cy + 46, 40, 4, 'rgba(0,0,0,.55)');
    c.fillStyle = '#000'; c.fillRect(x0 - 3, y0 - 3, S + 6, S + 6);
    c.fillStyle = '#ff4d4d'; c.fillRect(x0 - 2, y0 - 2, S + 4, S + 4);
    c.fillStyle = '#120e18'; c.fillRect(x0 - 1, y0 - 1, S + 2, S + 2);
    if (im.complete && im.naturalWidth) c.drawImage(im, x0, y0 + lunge, S, S); else { c.fillStyle = '#2a0d10'; c.fillRect(x0, y0, S, S); }
    if (pct < 1) { c.fillStyle = 'rgba(255,40,40,' + ((1 - pct) * .22).toFixed(3) + ')'; c.fillRect(x0, y0, S, S); }
    var cracks = [[[-6, -12], [-10, -18], [-9, -24], [-14, -30]], [[8, 6], [14, 9], [17, 16], [24, 18]], [[-7, 9], [-12, 14], [-18, 15], [-22, 22]], [[10, -8], [16, -14], [22, -13], [27, -20]], [[0, 12], [2, 20], [-1, 27], [1, 33]], [[-12, -2], [-20, -4], [-26, 1], [-32, -1]]];
    var nc = Math.floor((1 - pct) * 7); c.fillStyle = '#f2e9d8';
    for (i = 0; i < Math.min(nc, cracks.length); i++) { var pts = cracks[i]; for (var j = 0; j < pts.length - 1; j++) { var p0 = pts[j], p1 = pts[j + 1]; for (var s = 0; s <= 6; s++) c.fillRect(Math.round(cx + p0[0] + (p1[0] - p0[0]) * s / 6), Math.round(cy - 6 + p0[1] + (p1[1] - p0[1]) * s / 6), 1, 1); } }
    if (B.fl > 0) { c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(x0, y0, S, S); }
    c.fillStyle = '#000'; c.fillRect(x0 - 3, y0 + S + 4, S + 6, 7); c.fillStyle = '#3a0d10'; c.fillRect(x0 - 2, y0 + S + 5, S + 4, 5);
    c.fillStyle = '#ff4d4d'; c.fillRect(x0 - 2, y0 + S + 5, Math.max(0, Math.round((S + 4) * pct)), 5); c.fillStyle = '#ff8f8f'; c.fillRect(x0 - 2, y0 + S + 5, Math.max(0, Math.round((S + 4) * pct)), 1);
    var cN = this.crewN(); CREW.forEach(function (C, k) { if (k >= cN) return; drawChar(c, C.id, [9, 22, 108, 121, 35][k], 166, { of: g.outfit[k], dir: k > 1 ? -1 : 1, tool: false }); });
  }
  renderVals() {
    var v = this._rvBase(), g = this.g, self = this, S = g.sheet, adult = this.isAdult(), age = g.age || this.props.age || 'adult';
    var eurOf = function (d) { return '€' + (d * 0.0099).toFixed(2); };
    v.itemRows = v.itemRows.map(function (r, k) { return Object.assign({}, r, { eur: eurOf(SHOP.items[k].cost) }); });
    var isEur = !!(S && S.eur);
    if (S && !isEur && S.it && S.it.cost) v.sheetPrice = S.it.cost + ' ◆ · ≈ ' + eurOf(S.it.cost);
    if (isEur) {
      v.sheetNote = 'Incl. VAT. Charged by the ' + STORE_NAME + '.';
      if (!S.ok && !S.done) { v.sheetBtnBg = '#3a3047'; v.sheetBtnFg = '#9b93ab'; }
      var c0 = v.sheetConfirm; v.sheetConfirm = function () { if (!S.ok) { self.toast('Please tick the box first.'); self.forceUpdate(); return; } c0(); };
    }
    v.sheetIsEur = isEur && !S.done; v.sheetOk = !!(S && S.ok); v.sheetOkMark = S && S.ok ? '✓' : ''; v.sheetOkBd = S && S.ok ? '#5be37a' : '#6b6178';
    v.sheetToggle = function () { if (S) { S.ok = !S.ok; self.forceUpdate(); } };
    v.shopEur = adult && !g.shopHidden; v.shopLocked = !v.shopEur;
    v.shopLockText = adult ? 'You switched it off in Privacy & rights. Switch it back on there any time.' : 'Real-money purchases are off for players under 18. Diamonds you earn by playing still work for Consumables below.';
    var A = g.away, hm = function (s) { s = Math.floor(s); var h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60); return h ? h + 'h ' + ('0' + m).slice(-2) + 'm' : m + 'm'; };
    v.awayOn = !!A && !A.done && !this.state.splash && !v.showAge;
    if (A && A.info) { v.awayTime = '–'; v.awayPct = '0%'; v.awayBarCol = '#6fd3ff'; v.awayCapText = 'No time away yet. Offline cap: ' + hm(A.cap) + '.'; v.awayCash = '$0'; v.awayLoot = '0'; v.awayBoss = 'Your crew gathers intel for the next heist while you are away.'; v.awayRate = 'Crew earns ' + money(this.offRate() * 3600) + ' per hour offline (50 % of live speed).'; v.awayBtn = 'CLOSE'; v.awayBtnBg = '#5be37a'; }
    else if (A) { var capped = A.sec > A.cap; v.awayTime = hm(A.sec); v.awayPct = Math.round(A.used / A.cap * 100) + '%'; v.awayBarCol = capped ? '#ff6b6b' : '#6fd3ff';
      v.awayCapText = capped ? 'Crew stops at ' + hm(A.cap) + '. You were away longer, so ' + hm(A.sec - A.cap) + ' went unpaid.' : hm(A.used) + ' of ' + hm(A.cap) + ' offline time used';
      v.awayCash = '+' + money(A.cash); v.awayLoot = '+' + num(A.loot) + ' pieces · +' + num(A.intel || 0) + ' intel';
      v.awayBoss = A.bossReady ? 'Your next boss is ready to fight.' : A.bossLeft > 0 ? 'Next boss unlocks in ' + hm(A.bossLeft) + '. The timer kept running while you were away.' : 'Floors, bosses and gadgets wait for you. Only the crew works offline.';
      v.awayRate = 'Crew earns ' + money(this.offRate() * 3600) + ' per hour offline (50 % of live speed). In the app, time is checked against the server clock.';
      v.awayBtn = A.review ? 'CLOSE' : 'COLLECT ' + money(A.cash); v.awayBtnBg = '#5be37a'; }
    v.awayCollect = function () { if (!A) return; if (A.review) { A.done = true; if (A.info) g.away = null; self.forceUpdate(); return; } g.cash += A.cash; var a = TIERS[lootIdx(g.floor)]; g.goods[a] = (g.goods[a] || 0) + A.loot; var gotI = self.addIntel(A.intel || 0); A.done = true; self.sfx('clear'); self.toast('+' + money(A.cash) + ' and ' + num(A.loot) + ' loot collected.'); self.forceUpdate(); };
    var unl = { fence: g.maxFloor >= 2 || g.bossLv > 1, crew: g.maxFloor >= 3 || g.bossLv > 1, stash: g.bossLv > 1 };
    var lockNav = function (k, nav, go, msg) { if (unl[k]) return; v[nav] = '#3a3047'; v[go] = function () { self.toast(msg); self.forceUpdate(); }; };
    lockNav('fence', 'navFence', 'goFence', "Lou's Workbench opens at floor 2."); lockNav('crew', 'navCrew', 'goCrew', 'Your crew shows up at floor 3.'); lockNav('stash', 'navStash', 'goStash', 'The Stash opens after Boss 1.');
    if (!unl.fence) v.dotBench = false; if (!unl.crew) v.dotCrew = false;
    v.showGems = g.bossLv > 2; v.showShards = g.bossLv > 1;
    var dfmt = function (s) { s = Math.max(0, Math.ceil(s)); var d = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60); return d ? d + 'd ' + hh + 'h' : hh ? hh + 'h ' + ('0' + mm).slice(-2) + 'm' : mm + ':' + ('0' + Math.floor(s % 60)).slice(-2); };
    var nL = g.bossLv, nF = Math.ceil(nL * 10 / 3), ns = null;
    var unclaimed = 0; for (var q9 = 1; q9 < g.bossLv; q9++) if (!g.claimed[q9]) { unclaimed = q9; break; }
    var rcp = RECIPES.find(function (r) { return !(r.k === 'dmg' && g.chal && g.chal.c.noTap) && recipeUnl(r, g) && !recipeMaxed(r, g) && recipeCost(r, crL(g, r.k)).every(function (c) { return (g.goods[c[0]] || 0) >= Math.ceil(c[1] * (1 - .05 * self.tl('c4'))); }); });
    var treeOk = TREE.some(function (B) { return B.nodes.some(function (nd, row) { return self.tl(nd[0]) < nd[4] && (row === 0 || self.tl(B.nodes[row - 1][0]) > 0) && g.crystals >= self.treeCost(nd[3]); }); });
    if (g.chal) ns = null;
    else if (nL > 36 && !g.owned.ring) ns = ["Decode the Kingpin's Ledger", function () { self.setTab('finish'); }];
    else if (nL > 36) ns = ['The Kingpin is done. Finish the Collection and the Tree.', function () { self.setTab('album'); }];
    else if (unclaimed) ns = ['Claim your Boss ' + unclaimed + ' reward', function () { self.setState({ pt: 0 }); self.setTab('progress'); }];
    else if (self.heistReady()) ns = ['Boss ' + nL + ' ' + BNAMES[nL - 1] + ' is ready. Fight!', function () { self.setTab('road'); }];
    else if (rcp && unl.fence) ns = ['Craft ' + rcp.n + ' Lv ' + (crL(g, rcp.k) + 1) + ' at the Bench', function () { self.setTab('fence'); }];
    else if (treeOk) ns = ['Learn a Hustle Tree skill', function () { self.setState({ pt: 3 }); self.setTab('progress'); }];
    else if (g.maxFloor < nF) ns = ['Reach floor ' + nF + ' to fight Boss ' + nL, function () { self.setTab('tower'); }];
    else if (self.heistReq().some(function (r) { return !r.ok && !r.intel; })) { var rq = self.heistReq().find(function (r) { return !r.ok && !r.intel; }); ns = ['Heist plan: ' + rq.t, function () { self.setTab(rq.go || 'road'); }]; }
    else if (g.bossCd <= 0) ns = ['Intel ' + num(Math.floor(g.intel)) + ' / ' + num(intelNeed(nL)) + '. Keep hustling, the crew digs while you play.', function () { self.setTab('road'); }];
    else if (g.bossCd > 0) { var ch9 = CHAL.find(function (c) { return !g.chalDone[c.id]; }); ns = ch9 ? ['Boss ' + nL + ' in ' + dfmt(g.bossCd) + '. Meanwhile: ' + ch9.n + ' challenge, +3 shards', function () { self.setState({ pt: 2 }); self.setTab('progress'); }] : ['Boss ' + nL + ' in ' + dfmt(g.bossCd) + '. Meanwhile: fill the Collection', function () { self.setTab('album'); }]; }
    else ns = ['Boss ' + nL + ' in ' + dfmt(g.bossCd) + '. Farm cash and upgrade.', function () { self.setTab('road'); }];
    v.nextOn = !!ns && !!g.hinted && g.mode === 'hustle'; v.nextText = ns ? ns[0] : ''; v.nextGo = ns ? ns[1] : function () {};
    var tipLv = 0, tipCash = g.cash + (A && !A.review && !A.info ? A.cash : 0), tipSum = 0; while (tipLv < 200) { var tc = Math.round(400 * Math.pow(1.25, g.tapLv + tipLv)); if (tipSum + tc > tipCash) break; tipSum += tc; tipLv++; }
    v.awayTipOn = !!A && !A.review && !A.info && tipLv > 0; v.awayTip = 'COLLECT + CROWBAR +' + tipLv;
    v.awaySpend = function () { var n = tipLv; v.awayCollect(); for (var i = 0; i < n; i++) { var c = Math.round(400 * Math.pow(1.25, g.tapLv)); if (g.cash < c) break; g.cash -= c; g.tapLv++; } self.toast('Collected and bought Crowbar +' + n + '.'); self.forceUpdate(); };
    var hm2 = function (s) { s = Math.floor(s); return Math.floor(s / 3600) + 'h ' + ('0' + Math.floor(s % 3600 / 60)).slice(-2) + 'm'; };
    v.statsObj = { mps: v.incomeText ? v.incomeText.replace(' / sec', '') : '', gems: num(g.gems), comp: v.compText || '', bosses: (g.bossLv - 1) + ' / 36', bossPct: Math.round((g.bossLv - 1) / 36 * 100) + '%', floor: g.maxFloor + ' / 120', cred: v.presNow || ('+' + Math.round((g.cred || 0) * 1.5) + ' %'), crew: this.crewN() + ' / 5', play: hm2(g.t), away: g.away ? hm2(g.away.sec) : 'first visit', founder: !!g.owned.founder, fSince: g.founderAt ? new Date(g.founderAt).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—', fDrops: num(g.dropsGot || 0), fFast: num(g.fastN || 0) };
    v.isAlbum = this.state.tab === 'album';
    if (v.isAlbum || this.state.tab === 'more') {
      var tot = 0, got = 0, mkSet = function (n, col, list, bonus) { var have = list.filter(function (x) { return x.ok; }).length; tot += list.length; got += have; var full = have === list.length; g.albPaid = g.albPaid || {}; if (full && !g.albPaid[n]) { g.albPaid[n] = 1; var gem = { 'HARBORSIDE LOOT': 100, 'UPTOWN LOOT': 250, 'SKYLINE LOOT': 500 }[n] || 0; g.gems += gem; self.toast(n + ' complete: ' + (gem ? '+' + gem + ' diamonds.' : 'gold frame unlocked.')); } return { n: n, col: col, have: have + ' / ' + list.length, rew: full ? '✓ ' + bonus : bonus, rcol: full ? '#5be37a' : '#6b6178', items: list.map(function (x) { return { n: x.ok ? x.n : '???', img: x.img, fit: x.fit, bd: x.ok ? col : '#211c2b', flt: x.ok ? 'none' : 'brightness(0) opacity(.35)' }; }) }; };
      var lootOf = function (a, b) { return TIERS.slice(a, b).map(function (k) { return { n: INFO[k] ? INFO[k].n : k, img: 'art/px/loot/' + k + '.png', fit: 'contain', ok: (g.goods[k] || 0) > 0 || (g.seen && g.seen[k]) }; }); };
      var bossOf = function (a, b) { return BNAMES.slice(a, b).map(function (n, i) { return { n: n, img: BART[a + i], fit: 'cover', ok: g.bossLv - 1 > a + i }; }); };
      v.albSets = [mkSet('HARBORSIDE LOOT', '#ffb43a', lootOf(0, 16), '+100 diamonds'), mkSet('UPTOWN LOOT', '#6fd3ff', lootOf(16, 32), '+250 diamonds'), mkSet('SKYLINE LOOT', '#ff5fa8', lootOf(32, 48), '+500 diamonds'), mkSet('BOSSES', '#ff6b6b', bossOf(0, 36), 'Gold frame')];
      v.albPct = Math.round(got / tot * 100) + ' %'; v.albShort = got + ' of ' + tot + ' found';
    }
    v.goAlbum = function () { self.setTab('album'); };
    v.isPrivacy = this.state.tab === 'privacy'; v.goPrivacy = function () { self.setTab('privacy'); };
    v.moreRows = [].concat.apply([], v.moreRows.map(function (r) {
      if (r.n === 'STATS') return [r, { n: 'COLLECTION', d: (v.albShort || '') + ' · loot and bosses', icon: iconURL('case', 3), op: 1, go: v.goAlbum }];
      if (r.n === 'SETTINGS') return Object.assign({}, r, { n: 'SETTINGS & PRIVACY', d: 'Sound, vibration, calm mode, your data, artwork rights', go: v.goPrivacy });
      if (r.n === 'SHOP' && !v.shopEur) return Object.assign({}, r, { d: adult ? 'Real-money shop switched off' : 'Off for players under 18 · earned diamonds only' });
      return r;
    }));
    v.showAge = !!this.state.ageAsk && !this.state.splash;
    if (g.tut == null) g.tut = this.props.tutorial ? 0 : 99;
    if (g.tut === 2 && g.tapLv > (g.tutLv0 || 0)) g.tut = 3;
    var TUT = ['Press and hold on any loot. You hit as long as you hold. Let go and you stop.', 'Your crew hits on their own, even while the app is closed. Break one piece to see what drops.', 'Cash buys upgrades. Tap CROWBAR below to hit harder.', 'Gadgets sit on the left. Tap the Firecracker to blast a whole cluster.', 'Clear every run on a floor to go up. When you feel strong, tap BOSS at the top. Each boss opens new floors.'];
    v.tutOn = g.tut < 5 && v.notBoss && this.state.tab === 'hustle' && !this.state.splash && !v.showAge; v.tutN = Math.min(5, g.tut + 1); v.tutText = TUT[Math.min(4, g.tut)] || ''; v.tutBtn = g.tut === 4;
    v.tutNext = function () { g.tut = 99; self.sfx('buy'); self.forceUpdate(); }; v.tutSkip = function () { g.tut = 99; self.forceUpdate(); };
    var pickAge = function (a) { return function () { g.age = a; g.ageSet = true; if (g.tut === 99 && !g.tutSeen) { g.tut = 0; } g.tutSeen = true; self.setState({ ageAsk: false }); }; };
    v.ageOpts = [{ n: 'UNDER 16', d: 'No real-money shop · leaderboard needs a parent', go: pickAge('u16') }, { n: '16 OR 17', d: 'No real-money shop', go: pickAge('u18') }, { n: '18 OR OLDER', d: 'Optional shop available', go: pickAge('adult') }];
    var c1 = v.closeSplash; v.closeSplash = function () { self.setState({ splash: false, ageAsk: !g.ageSet }); };
    v.lbOn = !!g.lbOn; v.lbOff = !g.lbOn;
    v.lbAgeNote = age === 'u16' ? 'You are under 16, so a parent has to agree first.' : 'You can play the whole game without joining.';
    v.lbJoinLabel = age === 'u16' ? 'A PARENT AGREES · JOIN' : 'JOIN WITH A NICKNAME'; v.lbJoinBg = '#6fd3ff'; v.lbJoinFg = '#0b0a12';
    // PORT: joining and leaving goes through the server. The nickname is generated (Boss-1234).
    v.lbJoin = function () {
      if (!self.live) { g.lbOn = true; self.toast('You joined. Nickname: ' + (g.nick || 'Boss-4821') + '.'); self.forceUpdate(); return; }
      if (!serverOnline()) { self.toast('The leaderboard needs a connection. Try again online.'); self.forceUpdate(); return; }
      var tries = 0, go = function () { var nick = g.nick || 'Boss-' + (1000 + Math.floor(Math.random() * 9000)); setBoard(true, nick).then(function (r) { if (r.ok) { g.nick = r.nick; g.lbOn = true; self.boards = {}; self.trackSeen(true); self.toast('You joined. Nickname: ' + r.nick + '.'); } else if (r.error === 'taken' && tries++ < 5) { g.nick = null; go(); return; } else self.toast('Could not join right now.'); self.forceUpdate(); }).catch(function () { self.toast('Could not join right now.'); self.forceUpdate(); }); };
      go();
    };
    v.lbLeave = function () {
      if (self.live && !serverOnline()) { self.toast('Leaving needs a connection. Try again online.'); self.forceUpdate(); return; }
      var done = function () { g.lbOn = false; self.boards = {}; self.trackSeen(); self.toast('You left. Your entry was deleted.'); self.forceUpdate(); };
      if (!self.live) { done(); return; }
      setBoard(false).then(done).catch(function () { self.toast('Could not leave right now.'); self.forceUpdate(); });
    };
    var on = function (b) { return { v: b ? 'ON' : 'OFF', bg: b ? '#5be37a' : '#211c2b', fg: b ? '#0b0a12' : '#9b93ab' }; };
    var tg = function (key, def) { return function () { setPut(key, !setGet(key, def)); self.syncSet(); if (key === 'snd' && g.snd) self.sfx('buy'); self.toast((key === 'mus' ? 'Music' : key === 'snd' ? 'Sound' : key === 'vib' ? 'Vibration' : key === 'calm' ? 'Calm mode' : 'Big numbers') + (setGet(key, def) ? ' on.' : ' off.')); self.forceUpdate(); }; };
    var onv = function (key, def) { return setGet(key, def); };
    v.setRows = [
      Object.assign({ n: 'MUSIC', d: 'Own chiptune theme per city + boss theme', op: 1, go: tg('mus', true) }, on(onv('mus', true))),
      Object.assign({ n: 'SOUND', d: 'Hits, breaks, boss fights', op: 1, go: tg('snd', true) }, on(onv('snd', true))),
      Object.assign({ n: 'VIBRATION', d: 'Crits, big breaks, boss wins', op: 1, go: tg('vib', true) }, on(onv('vib', true))),
      Object.assign({ n: 'CALM MODE', d: 'No screen shake, no hit pauses', op: 1, go: tg('calm', false) }, on(onv('calm', false))),
      Object.assign({ n: 'BIG NUMBERS', d: 'Larger damage and cash numbers', op: 1, go: tg('bigTxt', false) }, on(onv('bigTxt', false))),
      Object.assign({ n: 'REPLAY TUTORIAL', d: "Lou's 5 tips on the Hustle floor", op: 1, go: function () { g.tut = 0; self.setTab('hustle'); } }, { v: 'GO', bg: '#211c2b', fg: '#d6cde3' }),
      Object.assign({ n: 'AGE GROUP', d: age === 'adult' ? '18 or older' : age === 'u18' ? '16 or 17' : 'Under 16', op: 1, go: function () { self.toast('To change this, a parent resets it in the phone’s family settings.'); self.forceUpdate(); } }, { v: 'SET', bg: '#211c2b', fg: '#d6cde3' }),
      Object.assign({ n: 'LEADERBOARD', d: 'Nickname, best floor, prestige %', op: 1, go: function () { if (g.lbOn) v.lbLeave(); else self.setTab('ranks'); } }, on(!!g.lbOn)),
      Object.assign({ n: 'DELETE ALL MY DATA', d: 'Save game, leaderboard entry, settings', op: 1, go: function () { /* PORT: real delete with a second tap as confirm */ var now = Date.now(); if (self._delArm && now - self._delArm < 5000) { self._delArm = 0; if (serverConfigured() && !serverOnline()) { self.toast('Deleting needs a connection, so your server data goes too. Try again online.'); self.forceUpdate(); return; } deleteAccount().then(function (ok) { if (!ok) { self.toast('The server did not answer. Nothing was deleted. Try again.'); self.forceUpdate(); return; } self.wiped = true; wipeSave(); removeMirroredSave(); setTimeout(function () { location.reload(); }, 300); }); return; } self._delArm = now; self.toast('Tap DELETE again within 5 sec to wipe your save, settings and leaderboard entry.'); self.forceUpdate(); } }, { v: 'DELETE', bg: '#2a0d10', fg: '#ff8f8f' })
    ];
    return v;
  }
  _rvBase() {
    var g = this.g, st = this.state, self = this, D = this.dist(), tab = st.tab, isBoss = g.mode === 'boss' && tab === 'hustle';
    var alive = g.nodes.filter(function (n) { return n.hp > 0; }).length, total = g.nodes.length || 1;
    var B = g.boss;
    var ups = [['CROWBAR', 'tapLv', 400, 1.25, 'crowbar', function (lv) { return num(4 * Math.pow(1.08, lv) * self.glob() * Math.pow(1.08, g.cr.dmg)) + ' dmg'; }], ['CREW POWER', 'powLv', 640, 1.25, 'head', function (lv) { return num(2 * Math.pow(1.08, lv) * self.glob()) + ' dmg'; }], ['CREW SPEED', 'spdLv', 3200, 1.6, 'sneaker', function (lv) { return '+' + Math.min(lv, 30) * 10 + '%'; }]].map(function (u) {
      var lockT = u[1] === 'tapLv' && g.chal && g.chal.c.noTap, lv = g[u[1]], fav = u[1] !== 'tapLv', cost = fav ? Math.ceil(u[1] === 'powLv' ? Math.pow(1.12, lv) : 3 * Math.pow(1.25, lv)) : Math.round(u[2] * Math.pow(u[3], lv)), miss = fav ? Math.max(0, cost - g.favors) : 0, missCash = miss ? self.favPrice(miss) : 0, ok = !lockT && (fav ? g.favors >= cost || g.cash >= missCash : g.cash >= cost);
      return { name: u[0], lv: lv, effect: u[5](lv), cost: lockT ? 'LOCKED' : fav ? (miss && isFinite(missCash) ? money(missCash) : num(cost) + ' favors') : money(cost), icon: url(u[4], 4), bg: ok ? '#ffb43a' : '#211c2b', fg: ok ? '#1a1205' : '#9b93ab', bd: ok ? '#000' : '#3a3047', sh: ok ? 'inset 0 -4px 0 #c47f12, 3px 3px 0 #000' : 'none', buy: function () { if (!ok) { if (fav) { self.toast('Need ' + money(missCash) + ' to buy the missing ' + miss + ' favors from Lou.'); self.forceUpdate(); } return; } if (fav) { if (miss) { g.cash -= missCash; g.favors += miss; g.favBought += miss; self.toast('Bought ' + miss + ' favors from Lou for ' + money(missCash) + '.'); } g.favors -= cost; } else g.cash -= cost; g[u[1]]++; self.sfx('buy'); self.forceUpdate(); } };
    });
    var gads = g.gads.map(function (G, k) { var mx = self.gadMax(G.id), full = G.ch >= mx; return { label: G.n + ', ' + G.ch + ' of ' + mx + ' charges', icon: url(G.id, 2), ch: G.ch + '/' + mx, pct: full ? '100%' : Math.round(G.rt / G.rec * 100) + '%', col: G.col, border: G.ch > 0 ? G.col : '#3a3047', op: G.ch > 0 ? 1 : .6, fire: function () { self.fireGad(k, true); } }; });
    var dps = this.crewDmg() / this.crewInt() * this.crewN() * .9 * (CAF(g.floor) / HPF(g.floor)) * (g.golden ? 3 : 1) * this.cashMul();
    var rows = [], off = 0; this._towerOff = 0;
    DIST.slice().reverse().forEach(function (d) {
      var locked = g.bossLv - 1 < d.need;
      rows.push({ hdr: true, row: false, name: d.name, acc: d.acc, sw: d.sw, range: locked ? 'Beat Boss Lv ' + d.need : 'Floors ' + d.from + '–' + d.to });
      off += 44;
      for (var f = d.to; f >= d.from; f--) {
        var t = lootIdx(f), here = f === g.floor, open = !locked && f <= g.maxFloor;
        if (here) self._towerOff = off;
        rows.push({ hdr: false, row: true, f: f, i1: limg(TIERS[t]), i2: limg(TIERS[t + 1]), names: self.runsFor(f) + ' runs · ' + INFO[TIERS[t]].n + ', ' + INFO[TIERS[t + 1]].n,
          st: here ? 'YOU' : open ? 'GO' : 'LOCKED', stCol: here ? '#ffb43a' : open ? '#5be37a' : '#6b6178', numCol: here ? '#ffb43a' : '#f2e9d8',
          bg: here ? '#2a1d08' : '#17141f', bd: here ? '#ffb43a' : '#000', op: open || here ? 1 : .5,
          go: (function (ff, ok) { return function () { if (!ok) return; g.mode = 'hustle'; g.banner = null; g.fdir = 0; g.fade = 0; g.run = 1; self.newFloor(ff, false, false); self.setTab('hustle'); }; })(f, open) });
        off += 56;
      }
    });
    var curA = TIERS[lootIdx(g.floor)], curB = TIERS[lootIdx(g.floor) + 1];
    RC_CITY = cityOf(g.maxFloor);
    var lootGrid = TIERS.slice(RC_CITY * 16, RC_CITY * 16 + 16).map(function (k, j0) { var j = RC_CITY * 16 + j0; var have = g.goods[k] || 0, seen = have > 0 || firstFloor(j) <= g.maxFloor, here = k === curA || k === curB;
      var on = st.sel === j; return { go: function () { if (seen) self.setState({ sel: on ? -1 : j }); }, icon: limg(k), n: seen ? INFO[k].n : '???', count: seen ? num(have) : 'F' + firstFloor(j), op: seen ? 1 : .3, bd: on ? '#5be37a' : here ? '#ffb43a' : '#3a3047', bg: on ? '#0f1a14' : here ? '#2a1d08' : '#17141f', cc: seen ? '#f2e9d8' : '#6b6178' }; });
    var selK = st.sel >= 0 ? TIERS[st.sel] : null, selHave = selK ? (g.goods[selK] || 0) : 0, selP = selK ? Math.round(lootPrice(st.sel) * (1 + 0.1 * self.tl('c1')) * (1 + .1 * self.tl('c6'))) : 0, needFor = 0;
    if (selK) RECIPES.forEach(function (r) { if (!recipeUnl(r, g)) return; recipeCost(r, crL(g, r.k)).forEach(function (c) { if (c[0] === selK) needFor = Math.max(needFor, c[1]); }); });
    var sellN = function (n) { n = Math.min(n, selHave); return { n: n, v: money(n * selP) }; };
    var spare = Math.max(0, selHave - needFor);
    var sellBtns = [['SELL 10', sellN(10)], ['SELL SPARE', sellN(spare)], ['SELL ALL', sellN(selHave)]].map(function (b) { var ok = b[1].n > 0; return { n: b[0], v: b[1].v, bg: ok ? '#5be37a' : '#211c2b', fg: ok ? '#0b0a12' : '#6b6178', go: function () { if (!ok) return; g.goods[selK] -= b[1].n; g.cash += b[1].n * selP; self.toast('Sold ' + num(b[1].n) + ' ' + INFO[selK].n.toLowerCase() + ' for ' + money(b[1].n * selP) + '.'); self.forceUpdate(); } }; });
    var cryK = TIERS[lootIdx(g.floor)], cryN = Math.round(20 * Math.pow(1.15, g.crystalsMade)), cryOk = g.shards >= 10 && (g.goods[cryK] || 0) >= cryN;
    var fMax = 0, fSum = 0; while (fMax < 999) { var pnext = 250 * Math.pow(1.12, g.favBought + fMax) * (1 - .03 * self.tl('c7')); if (fSum + pnext > g.cash) break; fSum += pnext; fMax++; }
    var recipeRows = RECIPES.map(function (r) { var lockR = r.k === 'dmg' && g.chal && g.chal.c.noTap, l = crL(g, r.k), unl = recipeUnl(r, g), mx = recipeMaxed(r, g), cost = recipeCost(r, l).map(function (c) { return [c[0], Math.ceil(c[1] * (1 - .05 * self.tl('c4')))]; }), ok = unl && !mx && !lockR && cost.every(function (c) { return (g.goods[c[0]] || 0) >= c[1]; });
      var topK = TIERS[RC_CITY * 16 + r.m.reduce(function (a, m) { return Math.max(a, m[0]); }, 0)];
      return { t: r.t, n: r.n, lv: unl ? 'Lv ' + l + (r.max != null ? '/' + r.max : '') : 'LOCKED', now: unl ? r.eff(l) : 'Find ' + INFO[topK].n.toLowerCase() + ' to unlock', next: unl ? (mx ? 'MAXED' : r.step) : '', op: unl ? 1 : .55, mats: cost.map(function (c) { var have = g.goods[c[0]] || 0, seen = unl || have > 0; return { icon: limg(c[0]), txt: unl ? num(have) + '/' + num(c[1]) : '?', col: !unl ? '#6b6178' : have >= c[1] ? '#5be37a' : '#ff6b6b', label: INFO[c[0]].n, op: seen ? 1 : .25 }; }),
        btn: mx ? 'MAX' : 'CRAFT', bg: ok ? '#ffb43a' : '#211c2b', fg: ok ? '#1a1205' : '#6b6178', bd: ok ? '#000' : '#3a3047',
        go: function () { if (!ok) { if (!unl) { self.toast('Lou needs ' + INFO[topK].n.toLowerCase() + ' first. Climb higher.'); self.forceUpdate(); } return; } cost.forEach(function (c) { g.goods[c[0]] -= c[1]; }); g.cr[r.k] = l + 1; g.craftedSince = true; self.sfx('buy'); self.toast(r.n + ' Lv ' + g.cr[r.k] + '. ' + r.eff(g.cr[r.k]) + '.'); self.forceUpdate(); } }; });
    var benchTiers = RTIER.map(function (T, ti) { var rows = recipeRows.filter(function (r) { return r.t === ti; }), lv = rows.reduce(function (a, r, q) { return a + crL(g, RECIPES.filter(function (x) { return x.t === ti; })[q].k); }, 0); return { name: T[0], sub: T[1], rows: rows, info: rows.filter(function (r) { return r.op === 1; }).length + '/' + rows.length + ' open · ' + lv + ' levels' }; });
    var abil = [function () { return 'Every crew hit +' + (g.crewLv[0] * .3).toFixed(1) + ' damage'; }, function () { return 'Spots Golden Floors: +' + (g.crewLv[1] * .2).toFixed(1) + '% chance'; }, function () { return '+' + g.crewLv[2] + '% cash from every break'; }, function () { return 'Lights a Firecracker once charges are full'; }, function () { return 'Whole crew walks +' + (g.crewLv[4] || 0) + '% faster'; }];
    var crewRows = CREW.map(function (C, k) { var lv = g.crewLv[k], cost = Math.ceil(Math.pow(1.15, lv)), ok = g.favors >= cost; return { name: C.n, role: C.role, col: C.col, bg: C.bg, icon: charURL(C.id, 3, g.outfit[k]), oName: OUTFITS[g.outfit[k]].n, oAb: OUTFITS[g.outfit[k]].ab, oCol: OUTFITS[g.outfit[k]].col, picking: st.pick === k, oBtn: st.pick === k ? 'CLOSE' : 'CHANGE',
      toggle: function () { self.setState({ pick: st.pick === k ? -1 : k }); },
      opts: OORDER.map(function (oid) { var O = OUTFITS[oid], has = !!g.ownO[oid], on = g.outfit[k] === oid, bl = O.boss && g.bossLv - 1 < O.boss;
        return { icon: charURL(C.id, 2, oid), n: O.n, label: O.n + ': ' + O.ab, sub: on ? 'ON' : has ? O.s : O.price ? O.price + ' ◆' : 'Boss ' + O.boss, subCol: on ? '#5be37a' : has ? '#d6cde3' : O.price ? '#6fd3ff' : '#ff6b6b', bg: on ? '#1a2a1f' : '#0f0d15', bd: on ? '#5be37a' : has ? O.col : '#3a3047', op: has || O.price ? 1 : .55,
          go: function () { if (has) { g.outfit[k] = oid; self.forceUpdate(); } else if (O.price) self.openSheet({ n: O.n + ' outfit', d: O.ab + '.', cost: O.price, icon: 'gem', col: O.col, outfit: oid }); else { self.toast('Beat Boss Lv ' + O.boss + ' to unlock ' + O.n + '.'); self.forceUpdate(); } } }; }), ab: abil[k](), lv: lv, cost: cost + ' F', bgB: ok ? '#ffb43a' : '#211c2b', fg: ok ? '#1a1205' : '#9b93ab', bd: ok ? '#000' : '#3a3047', go: function () { if (!ok) return; g.favors -= cost; g.crewLv[k]++; self.forceUpdate(); } }; });

    var own = g.owned, S = g.sheet, sit = S && S.it, gemsShort = sit && sit.cost && g.gems < sit.cost;
    var gemRows = SHOP.gems.map(function (d) { var it = Object.assign({ n: num(d.amt) + ' DIAMONDS', d: d.bonus ? 'Includes ' + d.bonus + ' bonus diamonds.' : 'Spend them on items and boss retries.', col: '#6fd3ff' }, d); return { icon: iconURL(d.icon, 3), amt: num(d.amt), price: d.price, bonus: d.bonus || '', hasBonus: !!d.bonus, go: function () { self.openSheet(it); } }; });
    var featRows = SHOP.features.map(function (f) { var o = own[f.id], it = Object.assign({ kind: 'feat' }, f); return { icon: iconURL(f.icon, 3), n: f.n, d: f.d, col: f.col, label: o ? 'OWNED' : f.price, bg: o ? '#1a2a1f' : '#ffb43a', fg: o ? '#5be37a' : '#1a1205', sh: o ? 'none' : 'inset 0 -4px 0 #c47f12, 2px 2px 0 #000', go: function () { if (!own[f.id]) self.openSheet(it); } }; });
    var bundleRows = SHOP.bundles.map(function (b) { var it = Object.assign({ col: '#ff5fa8' }, b); return { icon: iconURL(b.icon, 3), n: b.n, d: b.d, price: b.price, go: function () { self.openSheet(it); } }; });
    var packRows = PACKS.map(function (p) { return { icon: iconURL(p.icon, 3), n: p.n, d: p.d, price: p.price, col: p.col, go: function () { self.openSheet(p); } }; });
    var megaRows = MEGA.map(function (m) { var it = Object.assign({ d: m.items.join(' · '), icon: m.i1, col: '#ffd36a' }, m); return { i1: iconURL(m.i1, 3), i2: iconURL(m.i2, 3), n: m.n, v: m.v, price: m.price, items: m.items.map(function (x) { return { x: x }; }), go: function () { self.openSheet(it); } }; });
    var itemRows = SHOP.items.map(function (i) { return { icon: iconURL(i.icon, 3), n: i.n, cost: i.cost, col: i.col, costCol: g.gems >= i.cost ? '#bdeeff' : '#ff6b6b', go: function () { self.openSheet(i); } }; });
    var CITIES = [{ n: 'HARBORSIDE', f0: 1, f1: 40, b: 12, col: '#ffb43a', img: 'art/px/bg-alley.png' }, { n: 'UPTOWN', f0: 41, f1: 80, b: 24, col: '#6fd3ff', img: 'art/px/bg-casino.png' }, { n: 'SKYLINE', f0: 81, f1: 120, b: 36, col: '#ff5fa8', img: 'art/px/bg-rooftop.png' }];
    var bossDone = g.bossLv - 1, finPct = Math.min(100, (Math.min(g.maxFloor, 120) / 120 * 50 + bossDone / 36 * 50));
    
    var readyN = 0; for (var q = 1; q <= g.bossLv - 1; q++) if (!g.claimed[q]) readyN++;
    var moreRows = [
      { n: 'STATS', d: 'Income, street power, play time', icon: iconURL('coin2', 3), op: 1, go: function () { self.setTab('stats'); } },
      { n: 'OFFLINE TRACKER', d: 'Last time away, crew rate, offline cap', icon: iconURL('moon', 3), op: 1, go: function () { if (self.g.away) { self.g.away.done = false; self.g.away.review = true; } else { self.g.away = { sec: 0, used: 0, cap: self.offCap(), cash: 0, loot: 0, bossReady: false, bossLeft: self.g.bossCd || 0, done: false, review: true, info: true }; } self.forceUpdate(); } },
      { n: 'PROGRESS', d: readyN ? readyN + ' boss reward' + (readyN > 1 ? 's' : '') + ' to claim' : 'Rewards, unlocks, challenges, Hustle Tree', icon: iconURL('charm', 3), op: 1, go: function () { self.setTab('progress'); } },
      { n: 'THE FINISH LINE', d: finPct.toFixed(1) + ' % complete', icon: iconURL('vip', 3), op: 1, go: function () { self.setTab('finish'); } },
      { n: 'LEADERBOARD', d: 'Floor, prestige and completion rankings', icon: iconURL('vip', 3), op: 1, go: function () { self.setTab('ranks'); } },
      { n: 'SHOP', d: 'Optional: diamonds, perks, Founders', icon: iconURL('gem', 3), op: 1, go: function () { self.setTab('shop'); } },
      { n: 'LAY LOW', d: 'Prestige: restart for Street Cred perks', icon: iconURL('moon', 3), op: 1, go: function () { self.setTab('laylow'); } },
      { n: 'SETTINGS', d: 'Sound, language, account', icon: iconURL('gear', 3), op: 1, go: function () { self.toast('Settings come in the next round.'); self.forceUpdate(); } }
    ];
    var stOpen = !!S, eur = sit && !sit.cost;
    var hpLeft = 0; g.nodes.forEach(function (n) { hpLeft += n.hp; });
    var cdps = this.crewDmg() / this.crewInt() * this.crewN(), secs = cdps > 0 ? Math.round(hpLeft / cdps) : 0, paceText = cdps > 0 ? Math.floor(secs / 60) + ':' + ('0' + secs % 60).slice(-2) : 'tap to break';
    var cd = Math.ceil(g.bossCd), cdStr = Math.floor(cd / 60) + ':' + ('0' + cd % 60).slice(-2), beaten = g.bossLv - 1, needF = Math.ceil(g.bossLv * 10 / 3), floorOk = g.maxFloor >= needF, ready = this.heistReady(), hq = this.heistReq(), hqPct = Math.round(hq.reduce(function (a, r) { return a + r.p; }, 0) / hq.length * 100);
    var roadRows = ROAD.map(function (r, i) { var done = r[0] <= beaten, next = r[0] === g.bossLv; return { lv: r[0], n: r[1], d: r[2], st: done ? 'DONE' : next ? 'NEXT' : '', stCol: done ? '#5be37a' : '#ffb43a', dotBg: done ? '#1a2a1f' : next ? '#2a0d10' : '#14111c', dotBd: done ? '#5be37a' : next ? '#ff4d4d' : '#3a3047', dotFg: done ? '#5be37a' : next ? '#ff6b6b' : '#6b6178', lineCol: done ? '#2c8a45' : '#2a2533', bg: next ? '#1c0c10' : '#17141f', bd: next ? '#ff4d4d' : '#3a3047', op: done || next ? 1 : .6 }; });
    var credGain = this.credGain();
    var albN = TIERS.slice(0, 48).filter(function (k) { return (g.goods[k] || 0) > 0; }).length + beaten; var comp = Math.round((Math.min(g.maxFloor, 120) / 120 * 25 + beaten / 36 * 30 + Object.keys(g.ownO).length / 7 * 15 + Math.min(g.lvl, 60) / 60 * 15 + albN / 84 * 15) * 10) / 10;
    // PORT: live game shows the server's list; the prototype's example rows stay for the design preview.
    var rkSrc = RK[st.rk].rows, rkLive = null;
    if (this.live) { if (tab === 'ranks') this.loadBoard(st.rk); var bk = (this.boards || {})[['finish', 'prestige', 'completion'][st.rk]]; rkLive = bk || null;
      rkSrc = ((bk && bk.rows) || []).map(function (r) { return [r.nick, st.rk === 0 ? r.finish_days + ' d' : st.rk === 1 ? '+' + num(r.prestige) + ' %' : Number(r.completion).toFixed(1) + ' %', CREW.some(function (C) { return C.id === r.crew; }) ? r.crew : 'vinnie', OUTFITS[r.outfit] ? r.outfit : 'street', st.rk === 0 ? (r.paid ? '★ perks' : 'no purchases') : 'Floor ' + r.max_floor]; }); }
    var rkData = { rows: rkSrc }, rkRows = rkData.rows.map(function (r, i) { var top = i < 3; return { rank: rkLive && rkLive.rows ? rkLive.rows[i].rank : i + 1, rs: top ? '12px' : '9px', rc: ['#ffd36a', '#d6dae4', '#e0a86e'][i] || '#9b93ab', icon: charURL(r[2], 2, r[3]), name: r[0], sub: r[4], v: r[1], vc: top ? '#ffd36a' : '#f2e9d8', bg: top ? '#1a1205' : '#17141f', bd: top ? '#6a4a12' : '#3a3047' }; });
    var won = B && B.state === 'won';

    return {
      canvasRef: this.canvasRef, pageRef: this.pageRef,
      moneyText: money(g.dc != null ? g.dc : g.cash), gemText: num(g.gems), floor: g.floor, districtName: D.name, accent: D.acc,
      clearPct: Math.round(((g.run - 1) + (1 - alive / total)) / this.runsFor(g.floor) * 100) + '%', runText: g.run + '/' + this.runsFor(g.floor), bossLv: g.bossLv, vaultIcon: url('vault', 3),
      worldDisplay: tab === 'hustle' ? 'flex' : 'none', pageDisplay: tab === 'hustle' ? 'none' : 'block',
      isBoss: isBoss, notBoss: !isBoss, gads: gads, golden: g.golden, buffOn: bagOn(g.bag, 'id'),
      buffText: Math.floor(Math.ceil(g.bag.id.left) / 60) + ':' + ('0' + Math.ceil(g.bag.id.left) % 60).slice(-2),
      showHint: !g.hinted && !g.banner && !g.chal,
      hasBanner: !!g.banner && !isBoss, bannerTitle: g.banner ? g.banner.t : '', bannerSub: g.banner ? g.banner.s : '',
      incomeText: dps > 0 ? money(dps) + ' / sec' : 'Hold to hit loot', leftText: 'Run ' + g.run + '/' + this.runsFor(g.floor) + ' · ' + alive + ' left · ' + (cdps > 0 ? '≈' : '') + paceText, ups: ups,
      bossAlarm: !!B && B.state === 'fight' && B.ph === 1, bossPhase: B ? ['1/3 LOCK', '2/3 ALARM', '3/3 VAULT DOOR'][B.ph || 0] : '', bossHint: B ? ['Crack the lock: only your crowbar.', 'Tap the 3 red sensors or fire a gadget.', 'Whole crew hits the door. Keep tapping!'][B.ph || 0] : '',
      bossTimeText: B ? '0:' + ('0' + Math.ceil(B.time)).slice(-2) : '', bossTimeCol: B && B.time < 8 ? '#ff4d4d' : '#f2e9d8',
      bossPct: B ? Math.round(B.hp / B.max * 100) + '%' : '0%', bossHpText: B ? num(B.hp) + ' / ' + num(B.max) : '',
      bossOver: !!B && B.state !== 'fight', resultCol: won ? '#5be37a' : '#ff4d4d',
      resultTitle: won ? (g.bossLv > 36 ? 'THE KINGPIN FALLS' : 'VAULT CRACKED') : "TIME'S UP",
      resultText: won ? (g.bossLv > 36 ? 'The last vault is empty except for one torn page. Your ledger is complete. Check The Finish Line.' : '+' + money(bossCash(g.bossLv - 1)) + ', +50 diamonds and ledger page ' + (g.bossLv - 1) + '. The crew lies low ' + Math.round(g.bossCdMax / 60) + ' min.') : 'The vault holds. Next try in 5 min. Get stronger meanwhile.',
      againLabel: 'BOSS ROAD',
      bossAgain: function () { self.leaveBoss(); self.setTab('road'); }, leaveBoss: function () { self.leaveBoss(); },
      enterBoss: function () { self.setTab('road'); }, openTower: function () { self.setTab('tower'); },
      goHustle: function () { self.setTab('hustle'); }, goFence: function () { self.setTab('fence'); }, goCrew: function () { self.setTab('crew'); },
      navHustle: tab === 'hustle' || tab === 'tower' ? '#ffb43a' : '#9b93ab', navFence: tab === 'fence' ? '#ffb43a' : '#9b93ab', navCrew: tab === 'crew' ? '#ffb43a' : '#9b93ab',
      isTower: tab === 'tower', isFence: tab === 'fence', isCrew: tab === 'crew',
      lvl: g.lvl, xpPct: Math.round(g.xp / this.needXp() * 100) + '%', xpText: num(g.xp) + ' / ' + num(this.needXp()) + ' XP',
      bossSub: ready ? 'Lv ' + g.bossLv + ' GO' : cd > 0 ? cdStr : 'Plan ' + hqPct + '%', bossSubCol: ready ? '#5be37a' : '#f2e9d8',
      openRoad: function () { self.setTab('road'); }, isRoad: tab === 'road', isLayLow: tab === 'laylow',
      salBig: charURL('sal', 3), moonIcon: iconURL('moon', 4),
      reqRows: hq.map(function (r) { var have = r.deliver ? (g.goods[r.deliver] || 0) : 0, give = r.deliver ? Math.min(have, r.need - g.delivered) : 0; return { t: (r.ok ? '✓ ' : '') + r.t, v: r.v, col: r.ok ? '#5be37a' : '#f2e9d8', bd: r.ok ? '#2c8a45' : '#3a3047', bar: r.ok ? '#5be37a' : r.intel ? '#6fd3ff' : '#ffb43a', pct: Math.round(r.p * 100) + '%', hasBtn: !r.ok && (r.deliver ? give > 0 : !!r.go), btn: r.deliver ? 'HAND OVER ' + num(give) : r.go === 'crew' ? 'OPEN CREW' : 'OPEN BENCH', go: function () { if (r.deliver) { g.goods[r.deliver] -= give; g.delivered += give; self.sfx('buy'); self.forceUpdate(); } else self.setTab(r.go); } }; }),
      intelNote: 'Intel: +1 per minute you play, +1 per 4 min away (up to 8 h). Max ' + INTEL_CAP + ' a day' + (g.intelBank > 0 ? ' · ' + num(Math.floor(g.intelBank)) + ' in your bank' : '') + '. Today ' + (g.intelToday || 0) + ' / ' + INTEL_CAP + '.',
      roadStatus: ready ? 'Plan complete. 3 phases: crack the lock, kill the alarm, break the door. 40 seconds.' : 'Finish the heist plan below. Then you get your shot at the vault.',
      cdText: cd > 0 ? cdStr : 'Open', cdCol: cd > 0 ? '#ff6b6b' : '#5be37a', cdPct: (cd > 0 ? Math.round(cd / g.bossCdMax * 100) : 0) + '%',
      req1: (floorOk ? '✓ ' : '✗ ') + 'Reach floor ' + needF + ' (best ' + g.maxFloor + ')', req1Col: floorOk ? '#5be37a' : '#ff6b6b',
      req2: (cd > 0 ? '✗ ' : '✓ ') + 'Vault cooldown over', req2Col: cd > 0 ? '#ff6b6b' : '#5be37a',
      fightLabel: ready ? 'FIGHT' : 'LOCKED', fightBg: ready ? '#ff4d4d' : '#211c2b', fightFg: ready ? '#0b0a12' : '#6b6178',
      fightBoss: function () { if (ready) self.enterBoss(false); }, canSkip: cd > 0,
      skipWait: function () { if (g.keys > 0) { g.keys--; g.bossCd = 0; self.forceUpdate(); } else if (g.gems >= 100) { g.gems -= 100; g.bossCd = 0; self.forceUpdate(); } else { self.toast('Not enough diamonds. The crew is back soon anyway.'); self.forceUpdate(); } }, skipCost: g.keys > 0 ? '1 OF ' + g.keys + ' KEYS' : '100 DIAMONDS',
      showSplash: !!st.splash, closeSplash: function () { self.setState({ splash: false }); }, bossArt: BART[Math.min(g.bossLv, 36) - 1], bossName: BNAMES[Math.min(g.bossLv, 36) - 1], winCd: cdFmt(BCD[Math.min(g.bossLv, 36) - 1]), roadRows: roadRows, cred: self.credFree(), credGain: credGain, beaten: beaten, layPct: Math.min(100, beaten / 8 * 100) + '%',
      perkRows: PERKS.map(function (p, i) { var lv = self.lpl(i), maxed = lv >= p[2], ok = !maxed && self.credFree() >= p[3]; return { n: p[0], d: p[1], max: p[2], lv: lv, cost: p[3], label: maxed ? 'MAX' : p[3] + ' Cred', bg: ok ? '#a35cff' : '#14111c', bd: ok ? '#000' : '#3a3047', fg: ok ? '#120e18' : '#9b93ab', buy: function () { self.buyPerk(i); } }; }),
      layBtn: self.canLayLow() ? 'LAY LOW · +' + self.credGain() + ' CRED' : (g.bossLv - 1 >= 8 ? 'FINISH THE HEIST FIRST' : 'BEAT BOSS LV 8 FIRST'), layGo: function () { self.layLow(); }, layCur: self.canLayLow() ? 'pointer' : 'default', layBg: self.canLayLow() ? '#a35cff' : '#211c2b', layFg: self.canLayLow() ? '#120e18' : '#6b6178', layBd: self.canLayLow() ? '#000' : '#3a3047', layShadow: self.canLayLow() ? 'inset 0 -4px 0 #6b3fa0, 3px 3px 0 #000' : 'none', credFreeText: self.credFree(),
      freeIcon: iconURL('crate', 2), freeLabel: g.freeCd > 0 ? Math.floor(g.freeCd / 60) + ':' + ('0' + Math.floor(g.freeCd % 60)).slice(-2) : 'CLAIM', freeBg: g.freeCd > 0 ? '#211c2b' : '#5be37a', freeFg: g.freeCd > 0 ? '#9b93ab' : '#0b0a12',
      freeClaim: function () { if (g.freeCd > 0) return; g.freeCd = g.owned.founder ? 840 : 900; addBox(g.bag, 'street'); openBox(g, g.bag, 'street', !!g.owned.vip); self.toast('Free Street Box: +25 diamonds and 1 Fake ID.'); self.trackSeen(); self.forceUpdate(); },
      dealItems: [{ icon: iconURL('gem', 2), n: '225' }, { icon: iconURL('crate', 2), n: '20' }, { icon: iconURL('safe', 2), n: '10' }],
      dealLabel: g.owned.deal ? 'OWNED' : '€1.99', dealBuy: function () { if (!g.owned.deal) self.openSheet({ deal: true, n: "Lou's welcome deal", d: '225 diamonds, 20 Street Boxes and 10 Vault Boxes. One per account.', price: '€1.99', icon: 'c_crates', col: '#ffc23d' }); },
      bundleRows: PBUNDLES.map(function (b) { var has = b.perks.every(function (p) { return g.owned[p]; }); return { i1: iconURL(b.i1, 3), i2: iconURL(b.i2, 3), x: b.x, n: b.n, bonus: b.bonus, label: has ? 'OWNED' : b.price, bg: has ? '#1a2a1f' : '#ff4d4d', fg: has ? '#5be37a' : '#f2e9d8', go: function () { if (!has) self.openSheet({ perks: b.perks, n: b.n, d: 'Both perks forever, plus ' + b.bonus + ' bonus diamonds.', price: b.price, icon: b.i2, col: '#6fd3ff', bonus: b.bonus }); } }; }),
      perkPips: PERKDEF.map(function (p) { return { c: g.owned[p.id] ? '#ffd36a' : '#2a2533' }; }),
      perkRows2: PERKDEF.map(function (p) { var has = g.owned[p.id]; return { icon: iconURL(p.icon, 3), x: p.x, n: p.n, d: p.d, label: has ? 'OWNED' : p.price, bg: has ? '#1a2a1f' : '#ff4d4d', fg: has ? '#5be37a' : '#f2e9d8', go: function () { if (!has) self.openSheet({ perks: [p.id], n: p.n, d: p.d + ', forever.', price: p.price, icon: p.icon, col: '#ff4d4d' }); } }; }),
      // PORT: boosts and offers that were defined in SHOP but never shown in the shop (needed for App Store review).
      boostRows: SHOP.features.filter(function (f) { return f.id !== 'auto'; }).map(function (f) { var has = !!g.owned[f.id]; return { icon: iconURL(f.icon, 3), x: '', n: f.n, d: f.d, label: has ? 'OWNED' : f.price, bg: has ? '#1a2a1f' : '#ff4d4d', fg: has ? '#5be37a' : '#f2e9d8', go: function () { if (!has) self.openSheet(Object.assign({ kind: 'feat' }, f)); } }; }),
      offerRows: [Object.assign({ once: 'starter' }, SHOP.featured), { once: 'deal', deal: true, n: "LOU'S WELCOME DEAL", d: '225 diamonds, 20 Street Boxes and 10 Vault Boxes. One per account.', price: '€1.99', icon: 'c_crates', col: '#ffc23d' }].concat(SHOP.bundles).map(function (o) { var has = !!(o.once && g.owned[o.once]); return { icon: iconURL(o.icon, 3), x: '', n: o.n, d: o.d, label: has ? 'OWNED' : o.price, bg: has ? '#1a2a1f' : '#ffb43a', fg: has ? '#5be37a' : '#1a1205', go: function () { if (!has) self.openSheet(Object.assign({ col: '#ffc23d' }, o)); } }; }),
      founderShow: !!g.founderShow, founderOpen: function () { g.founderShow = true; self.forceUpdate(); }, founderClose: function () { g.founderShow = false; self.forceUpdate(); },
      fBoxes: [{ icon: iconURL('c_g5', 2), n: '3,500 diamonds' }, { icon: iconURL('gold', 3), n: '4 Gold Boxes' }, { icon: iconURL('safe', 3), n: '25 Vault Boxes' }],
      fBig: [{ icon: iconURL('fire', 3), n: "FOUNDER'S FIRECRACKER", d: '2× game speed for a minute when you light it.' }, { icon: iconURL('case', 3), n: 'SUPPLY DROPS', d: 'Diamonds, crates and boosts every hour.' }, { icon: iconURL('vip', 3), n: 'FOUNDER LOUNGE', d: 'Permanent stats for backing the game.' }],
      fRows: [{ icon: iconURL('glass', 2), n: 'Offline cap doubled to 24 hours' }, { icon: iconURL('crate', 2), n: 'Free box refills 60 s faster' }, { icon: iconURL('crowbar', 3), n: 'Crowbar, gadget damage and XP 1.25×' }, { icon: iconURL('fire', 2), n: '+2 gadget charges' }, { icon: iconURL('gear', 2), n: 'Gadget recharge 1.10×' }, { icon: iconURL('grab', 2), n: 'Laundering: +2% double-stack chance' }, { icon: iconURL('coin2', 2), n: 'Founder stat page and badge' }],
      fBtn: g.owned.founder ? 'FOUNDER' : PERKDEF.every(function (p) { return g.owned[p.id]; }) ? 'BUY · €19.99' : 'OWN ALL 5 PERKS FIRST', fBtnBg: g.owned.founder ? '#1a2a1f' : PERKDEF.every(function (p) { return g.owned[p.id]; }) ? '#ffd36a' : '#211c2b', fBtnFg: g.owned.founder ? '#5be37a' : PERKDEF.every(function (p) { return g.owned[p.id]; }) ? '#0b0a12' : '#9b93ab',
      founderBuy: function () { if (g.owned.founder || !PERKDEF.every(function (p) { return g.owned[p.id]; })) return; g.founderShow = false; self.openSheet({ founder: true, n: 'Founders Bundle', d: 'Everything above, forever. Best value in the game.', price: '€19.99', icon: 'c_vault', col: '#ffd36a' }); },
      isRanks: tab === 'ranks', compText: comp.toFixed(1) + ' %', compPct: comp + '%',
      presNow: '+' + Math.round(g.cred * 1.5) + ' %', presNext: '+' + Math.round((g.cred + credGain) * 1.5) + ' %', presNowW: Math.min(100, g.cred * 1.5 / 3) + '%', presNextW: Math.min(100, (g.cred + credGain) * 1.5 / 3) + '%', runReady: Math.min(100, Math.round(beaten / 8 * 100)) + ' %',
      rkTabs: RK.map(function (k, i) { var on = st.rk === i; return { n: k.n, bg: on ? '#121a24' : '#14111c', bd: on ? '#6fd3ff' : '#3a3047', fg: on ? '#bdeeff' : '#9b93ab', go: function () { self.setState({ rk: i }); } }; }),
      rkScopes: (this.live ? ['Global'] : ['Global', 'Friends', 'Germany']).map(function (n, i) { var on = st.rs === i; return { n: n, bd: on ? '#6fd3ff' : 'transparent', fg: on ? '#f2e9d8' : '#9b93ab', go: function () { self.setState({ rs: i }); } }; }),
      rkNote: !this.live ? RK[st.rk].note : !serverOnline() ? 'Offline. The leaderboard needs a connection.' : rkLive && rkLive.rows && !rkLive.rows.length ? 'No entries yet. ' + RK[st.rk].note : RK[st.rk].note, rkRows: rkRows, meRank: this.live ? (rkLive && rkLive.me ? '#' + rkLive.me.rank : '—') : st.rk === 0 ? '—' : '#' + RK[st.rk].me[st.rs], meIcon: charURL('vinnie', 2, g.outfit[0]), meSub: 'Boss ' + beaten + ' · ' + comp.toFixed(1) + ' % complete', meV: RK[st.rk].mine(g, comp, credGain),
      isProgress: tab === 'progress', pt0: st.pt === 0, pt1: st.pt === 1, pt2: st.pt === 2, pt3: st.pt === 3,
      tipIcon: limg(g.tip), tipName: INFO[g.tip].n, tipText: self.tr('c3') ? '×2 · locked' : '×2 · ' + Math.floor(g.tipT / 60) + ':' + ('0' + Math.floor(g.tipT % 60)).slice(-2),
      pTabs: ['REWARDS', 'UNLOCKS', 'CHALLENGES', 'TREE'].map(function (n, i) { var on = st.pt === i, ready = 0; if (i === 0) for (var q = 1; q <= g.bossLv - 1; q++) if (!g.claimed[q]) ready++; if (i === 3) ready = Math.max(0, self.treePts()); return { n: n, bg: on ? '#2a1d08' : '#14111c', bd: on ? '#ffd36a' : '#3a3047', fg: on ? '#ffd36a' : '#9b93ab', dot: ready > 0, dotN: ready, go: function () { self.setState({ pt: i }); } }; }),
      rewRows: REW.map(function (r) { var L = r[0], done = !!g.claimed[L], ready = !done && L <= g.bossLv - 1;
        return { lv: L, art: BART[L - 1], flt: done || ready ? 'none' : 'grayscale(1) brightness(.5)', boss: BNAMES[L - 1], txt: r[1], op: done || ready ? 1 : .5, bg: ready ? '#2a1d08' : '#17141f', bd: ready ? '#ffd36a' : '#3a3047', lc: ready ? '#ffd36a' : done ? '#5be37a' : '#6b6178',
          btn: done ? 'CLAIMED' : ready ? 'CLAIM' : 'BOSS ' + L, btnBg: ready ? '#ffd36a' : '#211c2b', btnFg: ready ? '#0b0a12' : '#6b6178',
          go: function () { if (!ready) return; g.claimed[L] = 1; g.gems += r[2]; self.toast('Boss ' + L + ' reward: ' + r[1] + '.'); self.forceUpdate(); } }; }),
      chalRows: CHAL.map(function (c, i) { var done = !!g.chalDone[c.id], act = g.chal && g.chal.id === c.id, open = !done && !g.chal && beaten >= c.need;
        return { n: c.n, r: c.r, w: done ? '✓ ' + c.w : 'Reward: ' + c.w + ' + 3 Rep Shards', st: act ? 'ACTIVE' : done ? 'DONE' : open ? 'OPEN' : g.chal && !done ? 'WAIT' : 'BOSS ' + c.need, sc: act ? '#ff8fc4' : done ? '#5be37a' : open ? '#ffb43a' : '#6b6178', nc: done ? '#5be37a' : '#f2e9d8', bg: act ? '#1f1420' : open ? '#1c160a' : '#17141f', bd: act ? '#ff5fa8' : open ? '#ffb43a' : done ? '#2c8a45' : '#3a3047', op: done || open || act ? 1 : .5,
          canStart: open || act, btn: act ? 'LEAVE' : 'START',
          go: function () { if (act) self.endChal(false); else self.startChal(c.id); } }; }),
      treePts: Math.max(0, self.treePts()), treeHead: TREE.map(function (B) { return { n: B.b, col: B.col }; }),
      treeRise: self.treeTot() < 3 ? (3 - self.treeTot()) + ' at base price' : '+' + ((self.treeTot() - 3) * 2) + ' % price', treeLvText: (function () { var s = 0; Object.keys(g.tree).forEach(function (k) { s += g.tree[k]; }); return s + '/' + TREE_MAX; })(),
      treeCells: (function () { var out = []; for (var row = 0; row < 8; row++) TREE.forEach(function (B) { var nd = B.nodes[row], id = nd[0], lv = self.tl(id), mx = nd[4], cost = self.treeCost(nd[3]), prev = row === 0 || self.tl(B.nodes[row - 1][0]) > 0, full = lv >= mx, can = !full && prev && g.crystals >= cost;
          out.push({ icon: iconURL(TICON[id] || 'gear', 3), n: nd[1], d: nd[2], label: nd[1] + ': ' + nd[2] + ', level ' + lv + ' of ' + mx, st: !prev ? 'LOCKED' : 'Lv ' + lv + '/' + mx, st2: full ? 'MAX' : prev ? cost + ' crystal' + (cost > 1 ? 's' : '') : '', sc: full ? '#5be37a' : lv > 0 ? '#f2e9d8' : '#9b93ab', sc2: can ? B.col : '#6b6178', nc: prev ? B.col : '#6b6178',
            bg: full ? '#1a2a1f' : can ? '#1c160a' : lv > 0 ? '#17141f' : '#14111c', bd: full ? '#5be37a' : can ? B.col : lv > 0 ? '#3a6a4a' : '#3a3047', op: prev ? 1 : .5, line: row === 0 ? 'transparent' : prev ? B.col : '#2a2533',
            go: function () { if (!can) { if (prev && !full) { self.toast('Need ' + cost + ' Rep Crystal' + (cost > 1 ? 's' : '') + '. Craft them at the Workbench.'); self.forceUpdate(); } return; } g.crystals -= cost; g.tree[id] = lv + 1; self.toast(nd[1] + ' Lv ' + (lv + 1) + ': ' + nd[2] + '.'); self.forceUpdate(); } }); }); return out; })(),
      shardIcon: url('shard', 2), shardText: g.shards + '/10', shardBd: g.shards >= 10 ? '#ff5fa8' : '#3a3047', shardPct: Math.min(100, g.shards * 10) + '%', crystalIcon: url('crystal', 3),
      cryLootN: cryN, cryLootName: INFO[cryK].n.toLowerCase(), cryBg: cryOk ? '#ff5fa8' : '#211c2b', cryFg: cryOk ? '#0b0a12' : '#6b6178',
      craftCrystal: function () { if (!cryOk) { self.toast(g.shards < 10 ? 'Need 10 Rep Shards. They drop at random while you hustle.' : 'Need ' + cryN + ' ' + INFO[cryK].n.toLowerCase() + '.'); self.forceUpdate(); return; } g.shards -= 10; g.goods[cryK] -= cryN; g.crystals++; g.crystalsMade++; self.toast('Rep Crystal crafted. ' + g.crystals + ' ready for the Hustle Tree.'); self.forceUpdate(); },
      hasSel: !!selK, selIcon: selK ? limg(selK) : '', selName: selK ? INFO[selK].n.toUpperCase() : '', selHave: num(selHave), selPrice: money(selP), sellBtns: sellBtns,
      selNote: needFor > 0 ? 'Keep ' + num(needFor) + ' for your next recipe. "Sell spare" keeps them.' : 'No recipe needs this right now. Safe to sell.', selNoteCol: needFor > selHave ? '#ffb43a' : '#9b93ab',
      favIcon: url('favor', 3), favors: g.favors, fav1Price: money(self.favPrice(1)), fav1Bg: g.cash >= self.favPrice(1) ? '#c99bff' : '#211c2b', fav1Fg: g.cash >= self.favPrice(1) ? '#0b0a12' : '#6b6178',
      favMaxN: fMax > 0 ? fMax : 'MAX', favMaxPrice: fMax > 0 ? money(fSum) : '—', favMBg: fMax > 0 ? '#c99bff' : '#211c2b', favMFg: fMax > 0 ? '#0b0a12' : '#6b6178',
      buyFav1: function () { var p = self.favPrice(1); if (g.cash < p) return; g.cash -= p; g.favors++; g.favBought++; self.forceUpdate(); },
      buyFavMax: function () { if (fMax <= 0) return; g.cash -= fSum; g.favors += fMax; g.favBought += fMax; self.toast('+' + fMax + ' favors from Lou.'); self.forceUpdate(); },
      packRows: packRows, megaRows: megaRows,
      inChal: !!g.chal, chalName: g.chal ? g.chal.c.n : '', chalLeave: function () { self.endChal(false); },
      chalGoal: g.chal ? (function (C) { var c = C.c, s = c.floor ? 'Floor ' + Math.min(g.maxFloor, c.floor) + '/' + c.floor : 'Boss ' + (g.bossLv - 1) + '/' + c.boss; if (c.time) { var left = Math.max(0, c.time - C.t); s += ' · ' + Math.floor(left / 3600) + ':' + ('0' + Math.floor(left % 3600 / 60)).slice(-2) + ' left'; } return s + ' · ' + (c.noTap ? 'no crowbar upgrades' : c.noCrew ? 'crew benched' : c.halfCash ? 'cash halved' : c.noGad ? 'no gadgets' : c.heat ? 'bosses ×2 health' : 'race the clock'); })(g.chal) : '',
      hasChalRes: !!g.chalRes, chalResCol: g.chalRes && g.chalRes.ok ? '#5be37a' : '#ff6b6b', chalResIcon: url(g.chalRes && g.chalRes.ok ? 'crystal' : 'vault', 3),
      chalResTitle: g.chalRes ? (g.chalRes.ok ? 'CHALLENGE DONE' : 'CHALLENGE LEFT') : '', chalResText: g.chalRes ? (g.chalRes.ok ? g.chalRes.n + ' in ' + g.chalRes.time + '. Reward: ' + g.chalRes.w + ', +3 Rep Shards.' : g.chalRes.n + ' is still open. Try again any time.') : '',
      chalResClose: function () { g.chalRes = null; self.forceUpdate(); },
      isFinish: tab === 'finish', ledger: LEDGER.split('').map(function (ch, i) { var ok = i < bossDone; return { c: ok ? ch : '?', bg: ok ? '#2a1d3a' : '#14111c', col: ok ? '#e8d8ff' : '#3a3047' }; }), ledgerHave: Math.min(36, bossDone), ledgerDone: bossDone >= 36, ringOwned: !!g.owned.ring, ringOpen: !g.owned.ring, ringCode: this.live ? (g.ringCode || '—') : ringCode(), ledgerIn: g.ledgerIn || '',
      hallOn: !!g.hall, hallName: this.live ? (g.nick || 'your nickname') : (g.playerName || 'dockrat'), hallTick: g.hall ? '✓' : '', hallBox: g.hall ? '#5be37a' : '#211c2b', hallBd: g.hall ? '#2c8a45' : '#3a3047',
      hallToggle: function () { var to = !g.hall, done = function () { g.hall = to; self.trackSeen(); self.toast(to ? 'You are in the Hall of Kings.' : 'Your name was removed from the Hall of Kings.'); self.forceUpdate(); };
        if (!self.live || !serverConfigured()) { done(); return; } /* PORT: stored on the server */
        if (!serverOnline()) { self.toast('The Hall of Kings needs a connection.'); self.forceUpdate(); return; }
        if (to && !g.nick) { self.toast('Join the leaderboard first, so the Hall can show your nickname.'); self.forceUpdate(); return; }
        setHall(to).then(done).catch(function () { self.toast('Could not reach the Hall right now.'); self.forceUpdate(); }); },
      ledgerType: function (e) { g.ledgerIn = String(e.target.value || '').toUpperCase(); self.forceUpdate(); },
      ledgerTry: function () { var w = (g.ledgerIn || '').replace(/[^A-Z]/g, ''); if (w === 'RING' && g.owned.ring) { self.toast('The ring is already yours, King.'); } else if (w === 'RING' && g.bossLv <= 36) { /* PORT: only after The Kingpin, only once */ self.toast('Lou shakes his head. Finish the ledger first.'); } else if (w === 'RING') { var grant = function (code) { g.owned.ring = true; if (code) g.ringCode = code; g.gems += 3600; self.sfx('win'); self.toast('Lou nods. "The Harbor has a new king." +3,600 diamonds.'); self.trackSeen(true); self.forceUpdate(); };
          /* PORT: personal code HBR-XXXX-XXXX from the server */
          if (!self.live || !serverConfigured()) grant(null);
          else if (!serverOnline()) self.toast('Lou needs a connection to write your code. Try again online.');
          else pushSave(self.boardStats()).then(function () { return claimRing(); }).then(function (r) { if (r.ok) grant(r.code); else self.toast('Lou checks the books. Your finish has not reached him yet. Try again later.'); self.forceUpdate(); }).catch(function () { self.toast('Lou cannot reach his books right now. Try again later.'); self.forceUpdate(); }); } else { self.sfx('lose'); self.toast(w ? 'Lou shakes his head. Read the ledger again.' : 'Type the last word first.'); } self.forceUpdate(); },
      finPct: finPct.toFixed(1) + ' %', finW: finPct + '%', bossDone: bossDone,
      finCities: CITIES.map(function (C, i) { var fp = Math.max(0, Math.min(1, (g.maxFloor - C.f0 + 1) / (C.f1 - C.f0 + 1))), open = i === 0 || bossDone >= CITIES[i - 1].b; return { n: C.n, sub: 'Floors ' + C.f0 + '–' + C.f1 + ' · Bosses ' + (C.b - 11) + '–' + C.b, w: Math.round(fp * 100) + '%', pc: Math.round(fp * 100) + ' %', col: C.col, img: C.img, flt: open ? 'none' : 'grayscale(1) brightness(.35)', st: fp >= 1 ? 'DONE' : open ? 'NOW' : 'LOCKED', stc: fp >= 1 ? '#5be37a' : open ? C.col : '#6b6178' }; }),
      
      kingpinArt: 'art/px/boss-36-kingpin.png',
      slotText: own.slot || g.bossLv > 6 ? 'Unlocked. Juno the driver is in your crew.' : 'Beat Boss Lv 6, or unlock it in the Shop.', towerRows: rows, maxFloor: g.maxFloor,
      curA: limg(curA), curB: limg(curB), curText: INFO[curA].n + ' + ' + INFO[curB].n, louIcon: charURL('lou', 3), salIcon: charURL('sal', 2),
      lootGrid: lootGrid, recipeRows: recipeRows, benchTiers: benchTiers, crewRows: crewRows.map(function (r, k) { if (k < self.crewN()) return r; var when = CREW_JOIN[k]; return Object.assign({}, r, { ab: 'Not in the crew yet. Joins ' + when + '.', cost: 'LOCKED', bgB: '#211c2b', fg: '#6b6178', bd: '#3a3047', go: function () { self.toast(r.name + ' joins ' + when + '.'); self.forceUpdate(); } }); }),
      dotBench: tab !== 'fence' && (cryOk || RECIPES.some(function (r) { return recipeUnl(r, g) && !recipeMaxed(r, g) && recipeCost(r, crL(g, r.k)).every(function (c) { return (g.goods[c[0]] || 0) >= Math.ceil(c[1] * (1 - .05 * self.tl('c4'))); }); })),
      dotCrew: tab !== 'crew' && g.crewLv.some(function (lv, k) { return k < self.crewN() && g.favors >= Math.ceil(Math.pow(1.15, lv)); }),
      dotMore: tab !== 'more' && tab !== 'progress' && ((function () { for (var q = 1; q < g.bossLv; q++) if (!g.claimed[q]) return true; return false; })() || TREE.some(function (B) { return B.nodes.some(function (nd, row) { var lv = self.tl(nd[0]); return lv < nd[4] && (row === 0 || self.tl(B.nodes[row - 1][0]) > 0) && g.crystals >= self.treeCost(nd[3]); }); })),
      goShop: function () { self.setTab('shop'); }, restoreBuys: function (e) { if (e) e.preventDefault(); if (!storeAvailable()) { self.toast('Restoring works in the iOS and Android app.'); self.forceUpdate(); return; } self.toast('Checking your purchases…'); self.forceUpdate(); restoreIap().then(function (r) { self.toast(r === 'ok' ? 'Purchases restored.' : 'Could not reach the store. Try again later.'); self.forceUpdate(); }); }, goStash: function () { self.setTab('stash'); }, goMore: function () { self.setTab('more'); },
      navStash: tab === 'stash' ? '#ffb43a' : '#9b93ab', navMore: tab === 'more' || tab === 'shop' || tab === 'stats' ? '#ffb43a' : '#9b93ab',
      stashGame: { bag: g.bag, wallet: g, vip: !!g.owned.vip, heatOn: !this.live || g.lvl >= 15, changed: function () { self.trackSeen(); self.forceUpdate(); } }, // PORT: Stash on the save game
      crewShift: this.crewN() + ' of 5 on shift', crewOffText: 'Your crew keeps hitting loot while the app is closed, up to ' + Math.round(this.offCap() / 3600) + ' hours. Outfits give each member an extra skill.', // PORT: was fixed text
      isStash: tab === 'stash', isStats: tab === 'stats', isMore: tab === 'more', isShop: tab === 'shop',
      shopArt: iconURL('c_vault', 2), featIcon: iconURL('c_vault', 3), featLabel: own.starter ? 'OWNED' : '€2.99', featBg: own.starter ? '#5be37a' : '#ffb43a',
      featBuy: function () { if (!own.starter) self.openSheet(SHOP.featured); },
      gemRows: gemRows, featRows: featRows, itemRows: itemRows, moreRows: moreRows,
      showGift: !!st.gift, giftCollect: function () { g.cash += 184200; g.gems += 40; }, giftClose: function () { self.setState({ gift: false }); },
      hasToast: !!g.toast, toastText: g.toast || '',
      sheetOpen: stOpen, sheetAsk: stOpen && !S.done, sheetDone: stOpen && S.done, sheetDoneText: S && S.text || '',
      sheetCol: sit ? (sit.col || '#ffc23d') : '#ffc23d', sheetIcon: sit ? iconURL(sit.icon, 3) : '', sheetTitle: sit ? sit.n.toUpperCase() : '', sheetDesc: sit ? sit.d : '',
      sheetVia: eur ? 'Paid via ' + STORE_NAME : 'Paid with diamonds · you have ' + num(g.gems),
      sheetPrice: sit ? (eur ? sit.price : sit.cost + ' ◆') : '',
      sheetBtn: S && S.wait ? 'WAITING FOR THE STORE…' : eur ? 'PAY ' + ((self.iapPrices && sit && self.iapPrices[self.iapId(sit)]) || (sit && sit.price)) : gemsShort ? 'GET MORE DIAMONDS' : 'SPEND ' + (sit && sit.cost) + ' DIAMONDS',
      sheetBtnBg: eur ? '#f2e9d8' : gemsShort ? '#6fd3ff' : '#ffb43a', sheetBtnFg: '#0b0a12',
      sheetNote: eur ? (isNative ? 'Confirm in the ' + STORE_NAME + '. You can restore permanent items on any device.' : 'Purchases work in the iOS and Android app.') : 'Items go straight to your Stash.',
      sheetConfirm: function () { if (gemsShort) { g.sheet = null; self.setTab('shop'); return; } self.confirmBuy(); },
      sheetClose: function () { g.sheet = null; self.forceUpdate(); }
    };
  }
}

export default Component;
