// Host for the screen logic classes: a logic object owns state and computes the values the
// markup renders (renderVals). This mirrors how the design prototype runs its logic, so the
// game logic could be taken over without rewriting it.
import React, { createElement as h, Fragment, type ReactNode } from 'react';
import type { Vals } from './tpl';

export class DCLogic<P = Vals, S = Vals> {
  props: P;
  state: S = {} as S;
  /** set by the host after construction */
  __host?: DCHostBase;
  constructor(props: P) { this.props = props || ({} as P); }
  setState(update: Partial<S> | ((s: S) => Partial<S>), cb?: () => void) { this.__host?.__setLogicState(update as any, cb); }
  forceUpdate() { this.__host?.forceUpdate(); }
  componentDidMount() {}
  componentDidUpdate(_prev: P) {}
  componentWillUnmount() {}
  renderVals(): Vals { return {}; }
}

abstract class DCHostBase extends React.Component<Vals, { __v: number }> {
  abstract __setLogicState(update: any, cb?: () => void): void;
}

export function makeScreen(name: string, Logic: new (p: Vals) => DCLogic, render: (v: Vals) => ReactNode[]) {
  class Host extends DCHostBase {
    static displayName = name;
    logic: DCLogic;
    constructor(props: Vals) {
      super(props);
      this.state = { __v: 0 };
      this.logic = new Logic(this.userProps());
      this.logic.__host = this;
    }
    userProps(): Vals { const { __hostStyle, ...rest } = this.props; return rest; }
    __setLogicState(update: any, cb?: () => void) {
      const prev = this.logic.state;
      const patch = typeof update === 'function' ? update(prev) : update;
      this.logic.state = { ...prev, ...patch };
      this.setState((s) => ({ __v: s.__v + 1 }), cb);
    }
    componentDidMount() { this.logic.componentDidMount(); }
    componentDidUpdate(prev: Vals) { this.logic.props = this.userProps(); this.logic.componentDidUpdate(prev); }
    componentWillUnmount() { this.logic.componentWillUnmount(); }
    render() {
      const props = this.userProps();
      this.logic.props = props;
      const vals = { ...props, ...(this.logic.renderVals() || {}) };
      return h('div', { className: 'sc-host', style: this.props.__hostStyle }, h(Fragment, null, ...render(vals)));
    }
  }
  return Host;
}
