// Game logic for Stats, taken from Stats.dc.html (design handoff v0.4).
// Reference for all formulas. Changes against the prototype are marked with "PORT:".
/* eslint-disable */
// @ts-nocheck
import React from 'react';
import { DCLogic } from '../../runtime/dc';

class Component extends DCLogic {
  renderVals() { var e = !!this.props.embedded; return Object.assign(this._rv(), { standalone: !e, rootH: e ? '100%' : '844px', rootHH: e ? 'auto' : '844px', back: (ev) => { if (this.props.onBack) { ev.preventDefault(); this.props.onBack(); } } }); }
  _rv() {
    var p = this.props.stats || {};
    return { mps: p.mps || '$1,284', gems: p.gems || '3,912', comp: p.comp || '18.4 %', bosses: p.bosses || '4 / 36', bossPct: p.bossPct || '11%', floor: p.floor || '24 / 120', cred: p.cred || '+12.0 %', crew: p.crew || '4 / 5', play: p.play || '0h 12m', away: p.away || '3h 15m', founder: !!p.founder, fSince: p.fSince || '', fDrops: p.fDrops || '0', fFast: p.fFast || '0' }; // PORT: Founder card
  }
}

export default Component;
