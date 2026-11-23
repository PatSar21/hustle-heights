// Game logic for Stash, taken from Stash.dc.html (design handoff v0.4).
// Reference for all formulas. Changes against the prototype are marked with "PORT:".
/* eslint-disable */
// @ts-nocheck
import React from 'react';
import { DCLogic } from '../../runtime/dc';

var DEFS = {
  id: { name: 'Fake ID', rarity: 'RARE', color: '#4c8dff', effect: '+25% heist success', dur: 120 },
  phone: { name: 'Burner Phone', rarity: 'EPIC', color: '#a35cff', effect: '+50% crew speed', dur: 180 },
  charm: { name: 'Lucky Charm', rarity: 'LEGEND', color: '#ffc23d', effect: '+1 Lucky Break level', dur: 120 }
};
var KEYS = ['id', 'phone', 'charm'];
function fmt(s) { var m = Math.floor(s / 60); var r = s % 60; return m + ':' + (r < 10 ? '0' : '') + r; }
function btn(on, w) {
  var base = 'min-width:' + (w || 84) + 'px;min-height:44px;padding:0 10px;font-family:\'Press Start 2P\',monospace;font-size:10px;border:2px solid #000;';
  return on
    ? base + 'background:#ffb43a;color:#1a1205;box-shadow:inset 0 -4px 0 #c47f12,3px 3px 0 #000;cursor:pointer;'
    : base + 'background:#211c2b;color:#7d7590;border-color:#3a3047;cursor:default;';
}
class Component extends DCLogic {
  constructor(props) {
    super(props);
    this.state = {
      sel: 'id',
      inv: { id: { count: 3, left: 102 }, phone: { count: 1, left: 0 }, charm: { count: 2, left: 0 } },
      small: 67, big: 100, flash: '', street: 4, vault: 1, drop: ''
    };
  }
  componentDidMount() {
    this.t = setInterval(() => {
      var inv = this.state.inv; var next = {}; var changed = false;
      KEYS.forEach(function (k) {
        var it = inv[k];
        if (it.left > 0) { changed = true; next[k] = { count: it.count, left: it.left - 1 }; } else { next[k] = it; }
      });
      if (changed) this.setState({ inv: next });
    }, 1000);
  }
  componentWillUnmount() { clearInterval(this.t); clearTimeout(this.f); }
  flashFor(which) {
    clearTimeout(this.f);
    this.setState({ flash: which });
    this.f = setTimeout(() => this.setState({ flash: '' }), 1800);
  }
  addHeat(s, b) {
    this.setState({ small: Math.min(100, this.state.small + s), big: Math.min(100, this.state.big + b) });
  }
  renderVals() { var e = !!this.props.embedded; return Object.assign(this._rv(), { standalone: !e, rootH: e ? '100%' : '844px', rootHH: e ? 'auto' : '844px' }); }
  _rv() {
    var st = this.state; var self = this;
    var slots = KEYS.map(function (k) {
      var d = DEFS[k]; var it = st.inv[k]; var selected = st.sel === k; var active = it.left > 0;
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
    var d = DEFS[st.sel]; var it = st.inv[st.sel]; var active = it.left > 0;
    var canUse = !active && it.count > 0;
    var smallFull = st.small >= 100; var bigFull = st.big >= 100;
    function fill(p, full) { return 'position:absolute;left:0;top:0;bottom:0;width:' + p + '%;background:' + (full ? '#ff4d4d' : '#ffb43a') + ';box-shadow:inset 0 -4px 0 ' + (full ? '#a82a2a' : '#c47f12') + ';'; }
    return {
      slots: slots,
      sel: d,
      selIsId: st.sel === 'id', selIsPhone: st.sel === 'phone', selIsCharm: st.sel === 'charm',
      selTileStyle: 'width:60px;height:60px;flex:none;display:flex;align-items:center;justify-content:center;background:#211c2b;border:3px solid ' + d.color + ';',
      selTagStyle: 'font-family:\'Press Start 2P\',monospace;font-size:7px;padding:3px 5px;color:#0b0a12;background:' + d.color + ';',
      selStatus: active ? 'Active · ' + fmt(it.left) + ' left' : (it.count > 0 ? 'Lasts ' + (d.dur / 60) + ' min · ' + it.count + ' in stash' : 'None left. Open a box.'),
      useLabel: active ? 'ON' : 'USE',
      useBtnStyle: btn(canUse, 64),
      useSel: function () {
        if (!canUse) return;
        var inv = Object.assign({}, st.inv); inv[st.sel] = { count: it.count - 1, left: d.dur };
        self.setState({ inv: inv });
      },
      smallFillStyle: fill(st.small, smallFull), smallText: smallFull ? '100/100 · FULL' : st.small + '/100',
      smallCls: smallFull ? 'pulse' : '', smallBtnStyle: btn(smallFull),
      bigFillStyle: fill(st.big, bigFull), bigText: bigFull ? '100/100 · FULL' : st.big + '/100',
      bigCls: bigFull ? 'pulse' : '', bigBtnStyle: btn(bigFull),
      flashSmall: st.flash === 'small', flashBig: st.flash === 'big',
      claimSmall: function () {
        if (st.small < 100) return;
        var inv = Object.assign({}, st.inv); inv.id = { count: st.inv.id.count + 1, left: st.inv.id.left };
        self.setState({ small: 0, inv: inv }); self.flashFor('small');
      },
      claimBig: function () {
        if (st.big < 100) return;
        self.setState({ big: 0, vault: st.vault + 1 }); self.flashFor('big');
      },
      street: st.street, vault: st.vault,
      streetBtnStyle: btn(st.street > 0, 76), vaultBtnStyle: btn(st.vault > 0, 76),
      dropText: st.drop,
      openStreet: function () {
        if (st.street < 1) return;
        var k = 'id';
        var inv = Object.assign({}, st.inv); inv[k] = { count: st.inv[k].count + 1, left: st.inv[k].left };
        self.setState({ street: st.street - 1, inv: inv, drop: 'Got: 25 diamonds + ' + DEFS[k].name });
        self.addHeat(12, 4);
      },
      openVault: function () {
        if (st.vault < 1) return;
        var inv = Object.assign({}, st.inv); inv.phone = { count: st.inv.phone.count + 1, left: st.inv.phone.left };
        self.setState({ vault: st.vault - 1, inv: inv, drop: 'Got: 100 diamonds + Burner Phone + Rep Shard' });
        self.addHeat(25, 10);
      }
    };
  }
}

export default Component;
