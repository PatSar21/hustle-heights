// Game logic for Gift, taken from Gift.dc.html (design handoff v0.4).
// Reference for all formulas. Changes against the prototype are marked with "PORT:".
/* eslint-disable */
// @ts-nocheck
import React from 'react';
import { DCLogic } from '../../runtime/dc';

class Component extends DCLogic {
  constructor(props) { super(props); this.state = { done: false }; }
  renderVals() { var e = !!this.props.embedded; return Object.assign(this._rv(), { standalone: !e, rootH: e ? '100%' : '844px', rootBg: e ? 'rgba(5,4,10,.78)' : '#0b0a12', close: (ev) => { if (this.props.onClose) { ev.preventDefault(); this.props.onClose(); } } }); }
  _rv() {
    return {
      open: !this.state.done,
      done: this.state.done,
      collect: () => { this.setState({ done: true }); if (this.props.onCollect) this.props.onCollect(); }
    };
  }
}

export default Component;
