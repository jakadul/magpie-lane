import { createGameState } from '../state/game-state.js';
import { takeItem } from '../verbs/act-take.js';
import { goScene } from '../verbs/act-exit.js';
import { choose } from '../dialogue/dialogue-runner.js';
import { talkOdo } from '../dialogue/topics-odo.js';
import { talkWren, giveWren } from '../dialogue/topics-wren.js';
import { talkPim } from '../dialogue/topics-pim.js';
import { giveHessa } from '../dialogue/topics-hessa.js';
import { openClockCase } from '../story/clock-case.js';
import { lightLantern } from '../story/lantern-oil.js';
import { tryBoarding } from '../story/ferry-boarding.js';

// Screenshots are real states of the game, reached by playing the evening with the same functions a click calls.
function at(s, x, face = 1) {
  s.player.x = s.player.tx = x;
  s.player.facing = face;
}

function quayStart(seed) {
  const s = createGameState(seed);
  s.mode = 'play';
  talkOdo(s);
  s.dialogue = null;
  at(s, 200, -1);
  takeItem(s, 'specs');
  s.dialogue = null;
  return s;
}

function toTower(seed) {
  const s = quayStart(seed);
  goScene(s, 'shop', 880);
  at(s, 560);
  giveWren(s, 'specs');
  talkWren(s);
  choose(s, 0);
  goScene(s, 'tower', 880);
  talkPim(s);
  s.dialogue = null;
  at(s, 600);
  openClockCase(s);
  s.dialogue = null;
  return s;
}

function toKitchen(seed) {
  const s = toTower(seed);
  takeItem(s, 'ladle');
  goScene(s, 'shop', 110);
  goScene(s, 'quay', 110);
  goScene(s, 'kitchen', 880);
  at(s, 500);
  giveHessa(s, 'ladle');
  return s;
}

// The light-fingered evening: Mags lifts Wren's key in front of her, frees the clock, earns the oil,
// lights the lantern, and Odo still refuses her at the gangplank because Wren misses her key.
function lightFingered(seed) {
  const s = createGameState(seed);
  s.mode = 'play';
  talkOdo(s);
  s.dialogue = null;
  goScene(s, 'shop', 880);
  at(s, 300);
  takeItem(s, 'key');
  goScene(s, 'tower', 880);
  at(s, 600);
  openClockCase(s);
  takeItem(s, 'ladle');
  goScene(s, 'shop', 110);
  goScene(s, 'quay', 110);
  goScene(s, 'kitchen', 880);
  at(s, 500);
  giveHessa(s, 'ladle');
  choose(s, 1);
  goScene(s, 'quay', 396);
  at(s, 560);
  lightLantern(s);
  s.dialogue = null;
  return s;
}

const SHOTS = {
  cover(seed) {
    const s = lightFingered(seed);
    at(s, 630, 1);
    tryBoarding(s);
    s.reveal = true;
    s.mouse = { x: 944, y: 446 };
    return s;
  },
  coverSpecs(seed) {
    const s = quayStart(seed);
    at(s, 470, 1);
    talkOdo(s);
    s.reveal = true;
    s.mouse = { x: 946, y: 384 };
    return s;
  },
  tower(seed) {
    const s = toTower(seed);
    at(s, 520, 1);
    talkPim(s);
    s.mouse = { x: 654, y: 360 };
    return s;
  },
  kitchen(seed) {
    const s = toKitchen(seed);
    s.mouse = { x: 250, y: 252 };
    return s;
  },
  ledger(seed) {
    const s = toKitchen(seed);
    choose(s, 1);
    s.dialogue = null;
    s.toasts = [];
    s.mode = 'ledger';
    return s;
  },
  end(seed) {
    const s = toKitchen(seed);
    choose(s, 1);
    goScene(s, 'quay', 396);
    goScene(s, 'shop', 880);
    giveWren(s, 'key');
    goScene(s, 'quay', 110);
    lightLantern(s);
    tryBoarding(s);
    s.mode = 'end';
    s.mouse = { x: 1010, y: 628 };
    return s;
  },
  title(seed) {
    return createGameState(seed);
  },
};

export function buildShot(name, seed) {
  const make = SHOTS[name] || SHOTS.cover;
  const s = make(seed);
  s.time = 1.3;
  s.fade = 0;
  for (const t of s.toasts) t.age = 0.8;
  return s;
}
