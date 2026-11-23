import { createRoot } from 'react-dom/client';
import { createElement as h } from 'react';
import '@fontsource/press-start-2p/400.css';
import '@fontsource/vt323/400.css';
import './app.css';
import './game/styles/Game.css';
import './game/styles/Stash.css';
import './game/styles/Stats.css';
import './game/styles/Gift.css';
import { Game } from './game';
import { fitToScreen } from './runtime/fit';
import { restoreSave, setupApp } from './platform/native';
import { connectAtBoot } from './platform/server';

// Showcase mode (only in test builds, VITE_SHOWCASE=1): ?screen=fence&district=docks opens a
// screen in the prototype's demo state, so it can be compared with the design screenshots.
function showcaseProps(): Record<string, unknown> {
  if (import.meta.env.VITE_SHOWCASE !== '1') return {};
  const q = new URLSearchParams(location.search), p: Record<string, unknown> = {};
  q.forEach((val, key) => { p[key] = val === 'true' ? true : val === 'false' ? false : /^\d+$/.test(val) ? +val : val; });
  return p;
}

async function boot() {
  setupApp();
  await restoreSave();
  if (import.meta.env.VITE_SHOWCASE !== '1') await connectAtBoot(); // cloud save + server time
  const root = document.getElementById('app')!;
  createRoot(root).render(h(Game, showcaseProps()));
  fitToScreen(root);
}
boot();
