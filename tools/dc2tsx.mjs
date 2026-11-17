// Converts the design team's prototype files (*.dc.html) into source files we own:
//   src/game/tpl/<Name>.tpl.ts   – the screen markup as React render code
//   src/game/logic/<Name>.js     – the game logic class, unchanged except for import/export lines
//   src/game/styles/<Name>.css   – the <style> rules from the prototype head
// Usage: node tools/dc2tsx.mjs <path-to-design_handoff_backstreet_boss>
// This was run once to start the port. The generated files are now maintained by hand,
// so only re-run it on purpose (it overwrites them).
import fs from 'node:fs';
import path from 'node:path';
import { parseFragment } from 'parse5';

const SRC = process.argv[2];
if (!SRC) { console.error('usage: node tools/dc2tsx.mjs <handoff dir>'); process.exit(1); }
const OUT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..', 'src', 'game');
const NAMES = ['Game', 'Stash', 'Stats', 'Gift'];

const EVENT_MAP = Object.fromEntries(['Click', 'Change', 'Input', 'Submit', 'KeyDown', 'KeyUp', 'PointerDown', 'PointerUp',
  'PointerMove', 'PointerEnter', 'PointerLeave', 'PointerCancel', 'TouchStart', 'TouchEnd', 'TouchMove', 'TouchCancel',
  'MouseDown', 'MouseUp', 'MouseEnter', 'MouseLeave', 'Focus', 'Blur', 'ContextMenu', 'AnimationEnd', 'TransitionEnd']
  .map((e) => ['on' + e.toLowerCase(), 'on' + e]));
const kebabToCamel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function cssToObj(css) {
  const o = {};
  for (const decl of css.split(';')) {
    const i = decl.indexOf(':');
    if (i < 0) continue;
    const prop = decl.slice(0, i).trim();
    o[prop.startsWith('--') ? prop : kebabToCamel(prop)] = decl.slice(i + 1).trim();
  }
  return o;
}

// attribute value -> JS expression string
function attrExpr(raw) {
  const whole = raw.match(/^\s*\{\{([\s\S]+?)\}\}\s*$/);
  if (whole) return `r(v, ${JSON.stringify(whole[1].trim())})`;
  if (raw.includes('{{')) {
    const parts = raw.split(/\{\{([\s\S]+?)\}\}/g);
    return 'cat(' + parts.map((p, i) => (i & 1 ? `r(v, ${JSON.stringify(p.trim())})` : JSON.stringify(p))).join(', ') + ')';
  }
  return JSON.stringify(raw);
}

function propsCode(attrs, kind) {
  const out = [];
  for (const { name, value } of attrs) {
    if (name.startsWith('hint-')) continue;
    let key = name;
    if (kind === 'dom') {
      if (key === 'class') key = 'className';
      else if (key === 'for') key = 'htmlFor';
      else if (key.startsWith('on')) key = EVENT_MAP[key] || 'on' + key[2].toUpperCase() + key.slice(3);
      if (key === 'style') {
        if (value.includes('{{')) { out.push(`style: css(${attrExpr(value)})`); continue; }
        out.push(`style: ${JSON.stringify(cssToObj(value))}`); continue;
      }
    } else if (key.includes('-')) key = kebabToCamel(key);
    out.push(`${JSON.stringify(key)}: ${attrExpr(value)}`);
  }
  return '{' + out.join(', ') + '}';
}

// parse5 lower-cases attribute names; restore camelCase ones (onClick etc.) from the source
// by mapping known lower-case names. Event names are handled through EVENT_MAP.
function walk(node, ind) {
  const pad = '  '.repeat(ind);
  if (node.nodeName === '#text') {
    const txt = node.value;
    if (!txt.includes('{{')) {
      if (!txt.trim()) return txt.includes(' ') ? `${pad}" "` : null;
      return pad + JSON.stringify(txt.replace(/\s+/g, ' '));
    }
    const parts = txt.split(/\{\{([\s\S]+?)\}\}/g);
    return pad + 'txt(' + parts.map((p, i) => (i & 1 ? `r(v, ${JSON.stringify(p.trim())})` : JSON.stringify(p.replace(/\s+/g, ' ')))).join(', ') + ')';
  }
  if (node.nodeName === '#comment') return null;
  const tag = node.tagName;
  if (!tag) return null;
  const kids = (n) => (n.content || n).childNodes.map((c) => walk(c, ind + 2)).filter(Boolean);
  const list = (arr) => (arr.length ? '[\n' + arr.join(',\n') + `\n${pad}  ]` : '[]');
  const attr = (n) => Object.fromEntries(node.attrs.map((a) => [a.name, a.value]))[n];
  if (tag === 'helmet' || tag === 'script' || tag === 'style' || tag === 'link') return null;
  if (tag === 'sc-if') {
    const val = attr('value').match(/\{\{([\s\S]+?)\}\}/)[1].trim();
    return `${pad}iff(v, ${JSON.stringify(val)}, (v) => ${list(kids(node))})`;
  }
  if (tag === 'sc-for') {
    const lst = attr('list').match(/\{\{([\s\S]+?)\}\}/)[1].trim();
    return `${pad}each(v, ${JSON.stringify(lst)}, ${JSON.stringify(attr('as') || 'item')}, (v) => ${list(kids(node))})`;
  }
  if (tag === 'dc-import') {
    const name = attr('name');
    const attrs = node.attrs.filter((a) => a.name !== 'name' && a.name !== 'hint-size');
    const style = attrs.find((a) => a.name === 'style');
    const rest = attrs.filter((a) => a.name !== 'style');
    return `${pad}comp(${JSON.stringify(name)}, ${propsCode(rest, 'comp')}${style ? ', ' + JSON.stringify(cssToObj(style.value)) : ''})`;
  }
  return `${pad}el(${JSON.stringify(tag)}, ${propsCode(node.attrs, 'dom')}, ${list(kids(node))})`;
}

for (const name of NAMES) {
  const html = fs.readFileSync(path.join(SRC, name + '.dc.html'), 'utf8');
  const open = /<x-dc(?:\s[^>]*)?>/.exec(html);
  const close = html.lastIndexOf('</x-dc>');
  const tplSrc = html.slice(open.index + open[0].length, close);
  // styles from <helmet>
  const css = [...tplSrc.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1].trim()).join('\n');
  fs.mkdirSync(path.join(OUT, 'styles'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'styles', name + '.css'), `/* from ${name}.dc.html (design handoff v0.4) */\n${css}\n`);
  // template; parse5 lower-cases attribute names, which matches what our prop mapping expects
  const frag = parseFragment(tplSrc.replace(/<helmet>[\s\S]*?<\/helmet>/, ''));
  const body = frag.childNodes.map((c) => walk(c, 2)).filter(Boolean).join(',\n');
  fs.mkdirSync(path.join(OUT, 'tpl'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'tpl', name + '.tpl.ts'),
    `// Screen markup for ${name}, converted from ${name}.dc.html (design handoff v0.4) by tools/dc2tsx.mjs.\n` +
    `/* eslint-disable */\nimport { el, txt, iff, each, comp, r, cat, css, type Vals } from '../../runtime/tpl';\n\n` +
    `export default function render(v: Vals) {\n  return [\n${body}\n  ];\n}\n`);
  // logic
  const sm = /<script type="text\/x-dc" data-dc-script[^>]*>([\s\S]*?)<\/script>/.exec(html);
  fs.mkdirSync(path.join(OUT, 'logic'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'logic', name + '.js'),
    `// Game logic for ${name}, taken from ${name}.dc.html (design handoff v0.4).\n` +
    `// Reference for all formulas. Changes against the prototype are marked with "PORT:".\n` +
    `/* eslint-disable */\n// @ts-nocheck\nimport React from 'react';\nimport { DCLogic } from '../../runtime/dc';\n\n` +
    sm[1].trim() + `\n\nexport default Component;\n`);
  console.log('converted', name);
}
