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

const root = document.getElementById('app')!;
createRoot(root).render(h(Game, {}));
fitToScreen(root);
