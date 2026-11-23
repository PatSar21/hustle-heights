// Tiny template helpers used by the converted screen markup (src/game/tpl/*.tpl.ts).
// Expressions are the simple binding language from the prototype: paths (a.b, a[0], a[b]),
// literals, !x, and top-level ===, !==, ==, != comparisons.
import { createElement as h, Fragment, type ReactNode, type ComponentType } from 'react';

export type Vals = Record<string, any>;

const IDENT_RE = /^[A-Za-z_$][A-Za-z0-9_$]*/;
const NUMBER_RE = /^-?\d+(\.\d+)?$/;

function wrapsWhole(expr: string): boolean {
  let depth = 0;
  for (let i = 0; i < expr.length - 1; i++) {
    if (expr[i] === '(') depth++;
    else if (expr[i] === ')') { depth--; if (depth === 0) return false; }
  }
  return true;
}

function findEquality(expr: string): { index: number; op: string } | null {
  let depth = 0;
  for (let i = 0; i < expr.length; i++) {
    const c = expr[i];
    if (c === '[' || c === '(') depth++;
    else if (c === ']' || c === ')') depth--;
    else if (depth === 0 && (c === '=' || c === '!') && expr[i + 1] === '=') {
      if (i > 0 && (expr[i - 1] === '=' || expr[i - 1] === '!')) continue;
      if (!expr.slice(0, i).trim()) continue;
      return { index: i, op: expr[i + 2] === '=' ? c + '==' : c + '=' };
    }
  }
  return null;
}

function resolvePath(vals: Vals, expr: string): any {
  const head = expr.match(IDENT_RE);
  if (!head) return undefined;
  let cur: any = vals[head[0]];
  let i = head[0].length;
  while (i < expr.length) {
    if (expr[i] === '.') {
      const m = expr.slice(i + 1).match(IDENT_RE) || expr.slice(i + 1).match(/^\d+/);
      if (!m) return undefined;
      cur = cur == null ? undefined : cur[m[0]];
      i += 1 + m[0].length;
    } else if (expr[i] === '[') {
      let depth = 1, j = i + 1;
      while (j < expr.length && depth > 0) {
        if (expr[j] === '[') depth++;
        else if (expr[j] === ']') { depth--; if (depth === 0) break; }
        j++;
      }
      if (depth !== 0) return undefined;
      const key = r(vals, expr.slice(i + 1, j));
      cur = cur == null ? undefined : cur[key];
      i = j + 1;
    } else return undefined;
  }
  return cur;
}

/** Evaluate a binding expression against the render values. */
export function r(vals: Vals, src: string): any {
  const expr = String(src).trim();
  if (!expr) return undefined;
  if (expr[0] === '(' && expr[expr.length - 1] === ')' && wrapsWhole(expr)) return r(vals, expr.slice(1, -1));
  const eq = findEquality(expr);
  if (eq) {
    const lv = r(vals, expr.slice(0, eq.index));
    const rv = r(vals, expr.slice(eq.index + eq.op.length));
    switch (eq.op) {
      case '===': return lv === rv;
      case '!==': return lv !== rv;
      // eslint-disable-next-line eqeqeq
      case '==': return lv == rv;
      // eslint-disable-next-line eqeqeq
      default: return lv != rv;
    }
  }
  if (expr[0] === '!') return !r(vals, expr.slice(1));
  if (expr === 'true') return true;
  if (expr === 'false') return false;
  if (expr === 'null') return null;
  if (expr === 'undefined') return undefined;
  if (NUMBER_RE.test(expr)) return Number(expr);
  if (expr.length >= 2 && (expr[0] === '"' || expr[0] === "'") && expr[expr.length - 1] === expr[0]) return expr.slice(1, -1);
  return resolvePath(vals, expr);
}

/** Join a mixed attribute value such as "width: {{w}}px". */
export function cat(...parts: any[]): string {
  return parts.map((p) => (p == null ? '' : String(p))).join('');
}

const kebabToCamel = (s: string) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
/** Inline style string -> React style object. */
export function css(style: any): any {
  if (typeof style !== 'string') return style;
  const o: Record<string, string> = {};
  for (const decl of style.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    o[prop.startsWith('--') ? prop : kebabToCamel(prop)] = decl.slice(i + 1).trim();
  }
  return o;
}

export function el(tag: string, props: Vals, kids: ReactNode[]): ReactNode {
  if ('value' in props && props.value === undefined) props.value = '';
  if ('checked' in props && props.checked === undefined) props.checked = false;
  return h(tag, props, ...kids);
}

/** Text with {{bindings}}: each bound value sits in its own span, as in the prototype. */
export function txt(...parts: any[]): ReactNode {
  return h(Fragment, null, ...parts.map((p, i) => {
    if (!(i & 1)) return p;
    if (p === undefined || p === null || typeof p === 'boolean') return null;
    return h('span', { key: i, className: 'sc-interp' }, String(p));
  }));
}

export function iff(vals: Vals, expr: string, kids: (v: Vals) => ReactNode[]): ReactNode {
  return r(vals, expr) ? h(Fragment, null, ...kids(vals)) : null;
}

export function each(vals: Vals, expr: string, as: string, kids: (v: Vals) => ReactNode[]): ReactNode {
  const list = r(vals, expr);
  if (!Array.isArray(list)) return null;
  return h(Fragment, null, list.map((item, i) => h(Fragment, { key: i }, ...kids({ ...vals, [as]: item, $index: i }))));
}

const registry: Record<string, ComponentType<any>> = {};
export function registerComponent(name: string, c: ComponentType<any>) { registry[name] = c; }

const HOST_STYLE = new Set(['position', 'left', 'right', 'top', 'bottom', 'inset', 'width', 'height', 'zIndex', 'transform']);
/** An embedded sub-screen (Stash, Stats, Gift). */
export function comp(name: string, props: Vals, hostStyle?: Vals): ReactNode {
  const C = registry[name];
  if (!C) throw new Error('unknown component ' + name);
  let hs: Vals | undefined;
  if (hostStyle) { hs = {}; for (const k of Object.keys(hostStyle)) if (HOST_STYLE.has(k)) hs[k] = hostStyle[k]; }
  return h(C, { ...props, __hostStyle: hs });
}
