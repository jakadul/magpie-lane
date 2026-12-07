// MAGPIE LANE — everything you take, someone misses.
// Boot order puts the rule first: the gap ledger and townsfolk memory, then the story that tests them,
// then the point-and-click verbs, scenes, people and screen.
import { openGaps } from '../memory/gap-ledger.js';
import { noticeGapsOnEnter } from '../memory/owner-notices.js';
import { trustOf } from '../memory/trust-from-memory.js';
import { tryBoarding } from '../story/ferry-boarding.js';
import { talkTo } from '../dialogue/npc-topics.js';
import { actOn } from '../verbs/act-dispatch.js';
import { hotspotsFor } from '../scenes/scene-hotspots.js';
import { createGameState } from '../state/game-state.js';
import { createStage } from '../core/canvas-stage.js';
import { readUrlState } from '../core/url-state.js';
import { startLoop } from '../core/frame-loop.js';
import { renderFrame } from './render-frame.js';
import { updateFrame } from './update-frame.js';
import { bindPointer } from './pointer-input.js';
import { bindKeys } from './key-input.js';
import { buildShot } from '../shots/shot-scripts.js';

const canvas = document.getElementById('stage');
const g = createStage(canvas);
const url = readUrlState();

const game = {
  state: createGameState(url.seed),
  restart() {
    this.state = createGameState(url.seed);
  },
};

if (url.shot) {
  game.state = buildShot(url.shot, url.seed);
  game.state.frozen = true;
}

bindPointer(canvas, g, game);
bindKeys(game);
startLoop((dt) => updateFrame(game.state, dt), () => renderFrame(g, game.state));

renderFrame(g, game.state);
window.__shotReady = true;

// A small console handle for playtesting: the same functions the clicks use.
window.magpie = { game, openGaps, noticeGapsOnEnter, trustOf, tryBoarding, talkTo, actOn, hotspotsFor };
