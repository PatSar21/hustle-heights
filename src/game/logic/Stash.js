// Game logic for Stash, taken from Stash.dc.html (design handoff v0.4).
// Changes against the prototype are marked with "PORT:".
// PORT: the prototype kept a fixed demo inventory in this component. Now the Stash works on the
// save game (g.bag, see src/game/bag.ts) when the game passes props.game. Without it (design
// preview, screenshot comparison) it runs on a local copy of the prototype's demo inventory.
/* eslint-disable */
// @ts-nocheck
import { DCLogic } from '../../runtime/dc';
import { num } from '../formulas';
import { ITEMS as DEFS, ITEM_KEYS as KEYS, BOXES, HEAT_LEVEL, freshBag, useItem, tick, openBox, boxText, claimSmall, claimBig } from '../bag';

function fmt(s) { s = Math.ceil(s); var m = Math.floor(s / 60); var r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; }
function btn(on, w) {
  var base = 'min-width:' + (w || 84) + 'px;min-height:44px;padding:0 10px;font-family:\'Press Start 2P\',monospace;font-size:10px;border:2px solid #000;';
  return on
    ? base + 'background:#ffb43a;color:#1a1205;box-shadow:inset 0 -4px 0 #c47f12,3px 3px 0 #000;cursor:pointer;'
    : base + 'background:#211c2b;color:#7d7590;border-color:#3a3047;cursor:default;';
}
function demoModel(self) {
  var bag = freshBag();
  bag.id = { count: 3, left: 102 }; bag.phone = { count: 1, left: 0 }; bag.charm = { count: 2, left: 0 };
  bag.street = 4; bag.vault = 1; bag.small = 67; bag.big = 100;
  return { bag: bag, wallet: { gems: 0, shards: 0, crystals: 0, lvl: 99 }, vip: false, changed: function () { self.forceUpdate(); }, toast: function () {} };
}
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = { sel: 'id', flash: '', drop: '' };
    this.local = demoModel(this);
  }
  m() { return this.props.game || this.local; }
  componentDidMount() {
    // The game ticks its own bag. The demo model ticks here.
    this.t = setInterval(() => { if (this.props.game) return; tick(this.local.bag, 1); this.forceUpdate(); }, 1000);
  }
  componentWillUnmount() { clearInterval(this.t); clearTimeout(this.f); }
  flashFor(which) {
    clearTimeout(this.f);
    this.setState({ flash: which });
    this.f = setTimeout(() => this.setState({ flash: '' }), 1800);
  }
  renderVals() { var e = !!this.props.embedded; return Object.assign(this._rv(), { standalone: !e, rootH: e ? '100%' : '844px', rootHH: e ? 'auto' : '844px' }); }
  _rv() {
    var st = this.state, self = this, M = this.m(), bag = M.bag;
    var slots = KEYS.map(function (k) {
      var d = DEFS[k]; var it = bag[k]; var selected = st.sel === k; var active = it.left > 0;
      var dim = it.count === 0 && !active;
      return {
        isItem: true, isEmpty: false, isId: k === 'id', isPhone: k === 'phone', isCharm: k === 'charm',
        selected: selected, active: active, timer: fmt(it.left), countText: '×' + it.count,
        label: d.name + ', ' + it.count + ' in stash' + (active ? ', active' : ''),
        boxStyle: 'position:relative;width:52px;height:52px;box-sizing:border-box;padding:0;display:flex;align-items:center;justify-content:center;background:#211c2b;border:3px solid ' + d.color + ';cursor:pointer;opacity:' + (dim ? '0.4' : '1') + ';box-shadow:' + (selected ? '0 0 0 3px #f2e9d8,' : '') + '3px 3px 0 #000;',
        barStyle: 'height:4px;background:#ffb43a;width:' + (active ? Math.round(it.left / d.dur * 100) : 0) + '%;',
        pick: function () { self.setState({ sel: k }); }
      };
    });
    for (var i = 0; i < 3; i++) slots.push({ isItem: false, isEmpty: true });
    var d = DEFS[st.sel]; var it = bag[st.sel]; var active = it.left > 0;
    var canUse = !active && it.count > 0;
    // PORT: the Heat Meter unlocks at Hustler Lv 15 (level info text in the prototype).
    var heatOn = M.heatOn != null ? M.heatOn : (M.wallet.lvl || 0) >= HEAT_LEVEL; // the design preview shows it below Lv 15
    var small = Math.floor(bag.small), big = Math.floor(bag.big);
    var smallFull = heatOn && small >= 100; var bigFull = heatOn && big >= 100;
    function fill(p, full) { return 'position:absolute;left:0;top:0;bottom:0;width:' + p + '%;background:' + (full ? '#ff4d4d' : '#ffb43a') + ';box-shadow:inset 0 -4px 0 ' + (full ? '#a82a2a' : '#c47f12') + ';'; }
    function open(box, n) {
      return function () {
        var k = openBox(M.wallet, bag, box, M.vip, n); if (!k) return;
        self.setState({ drop: boxText(box, k) }); M.changed();
      };
    }
    return {
      // PORT: the prototype showed a fixed 1,240 diamonds. The game shows the player's own; the design preview keeps 1,240.
      gemsText: this.props.game ? num(M.wallet.gems || 0) : '1,240',
      slots: slots,
      sel: d,
      selIsId: st.sel === 'id', selIsPhone: st.sel === 'phone', selIsCharm: st.sel === 'charm',
      selTileStyle: 'width:60px;height:60px;flex:none;display:flex;align-items:center;justify-content:center;background:#211c2b;border:3px solid ' + d.color + ';',
      selTagStyle: 'font-family:\'Press Start 2P\',monospace;font-size:7px;padding:3px 5px;color:#0b0a12;background:' + d.color + ';',
      selStatus: active ? 'Active · ' + fmt(it.left) + ' left' : (it.count > 0 ? 'Lasts ' + (d.dur / 60) + ' min · ' + it.count + ' in stash' : 'None left. Open a box.'),
      useLabel: active ? 'ON' : 'USE',
      useBtnStyle: btn(canUse, 64),
      useSel: function () { if (useItem(bag, st.sel)) M.changed(); },
      smallFillStyle: fill(heatOn ? small : 0, smallFull), smallText: !heatOn ? 'Unlocks at Lv ' + HEAT_LEVEL : smallFull ? '100/100 · FULL' : small + '/100',
      smallCls: smallFull ? 'pulse' : '', smallBtnStyle: btn(smallFull),
      bigFillStyle: fill(heatOn ? big : 0, bigFull), bigText: !heatOn ? 'Unlocks at Lv ' + HEAT_LEVEL : bigFull ? '100/100 · FULL' : big + '/100',
      bigCls: bigFull ? 'pulse' : '', bigBtnStyle: btn(bigFull),
      flashSmall: st.flash === 'small', flashBig: st.flash === 'big',
      claimSmall: function () { if (!heatOn || !claimSmall(bag)) return; self.flashFor('small'); M.changed(); },
      claimBig: function () { if (!heatOn || !claimBig(bag)) return; self.flashFor('big'); M.changed(); },
      street: bag.street, vault: bag.vault, gold: bag.gold, hasGold: bag.gold > 0,
      streetBtnStyle: btn(bag.street > 0, 76), vaultBtnStyle: btn(bag.vault > 0, 76), goldBtnStyle: btn(bag.gold > 0, 76),
      street10: bag.street >= 10, vault10: bag.vault >= 10, tenBtnStyle: btn(true, 56),
      dropText: st.drop,
      openStreet: open('street', 1), openVault: open('vault', 1), openGold: open('gold', 1),
      openStreet10: open('street', 10), openVault10: open('vault', 10)
    };
  }
}

export default Component;
