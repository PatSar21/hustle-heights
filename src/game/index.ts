import { makeScreen } from '../runtime/dc';
import { registerComponent } from '../runtime/tpl';
import GameLogic from './logic/Game.js';
import StashLogic from './logic/Stash.js';
import StatsLogic from './logic/Stats.js';
import GiftLogic from './logic/Gift.js';
import gameTpl from './tpl/Game.tpl';
import stashTpl from './tpl/Stash.tpl';
import statsTpl from './tpl/Stats.tpl';
import giftTpl from './tpl/Gift.tpl';

export const Stash = makeScreen('Stash', StashLogic, stashTpl);
export const Stats = makeScreen('Stats', StatsLogic, statsTpl);
export const Gift = makeScreen('Gift', GiftLogic, giftTpl);
export const Game = makeScreen('Game', GameLogic, gameTpl);
registerComponent('Stash', Stash);
registerComponent('Stats', Stats);
registerComponent('Gift', Gift);
