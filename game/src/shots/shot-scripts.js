import { createGameState } from '../state/game-state.js';
import { takeItem } from '../verbs/act-take.js';
import { goScene as walkThrough } from '../verbs/act-exit.js';
import { hotspotsFor } from '../scenes/scene-hotspots.js';
import { lookAt } from '../verbs/act-look.js';
import { markRead } from '../state/progress-tally.js';
import { choose } from '../dialogue/dialogue-runner.js';
import { talkOdo } from '../dialogue/topics-odo.js';
import { talkWren, giveWren } from '../dialogue/topics-wren.js';
import { talkPim } from '../dialogue/topics-pim.js';
import { giveHessa } from '../dialogue/topics-hessa.js';
import { openClockCase } from '../story/clock-case.js';
import { lightLantern } from '../story/lantern-oil.js';
import { tryBoarding } from '../story/ferry-boarding.js';
import { offerToGull } from '../story/gull-trade.js';
import { giveBram, talkBram } from '../dialogue/topics-bram.js';
import { talkTamsin } from '../dialogue/topics-tamsin.js';

// On arrival the scripted courier looks round the room first, as a player does: every look is the real look verb.
function goScene(s, to, entry) {
  walkThrough(s, to, entry);
  for (const hs of hotspotsFor(s)) {
    if (hs.kind !== 'thing' && hs.kind !== 'item') continue;
    lookAt(s, hs);
    markRead(s, hs.id);
  }
  s.dialogue = null;
}

// Screenshots are real states of the game, reached by playing the evening with the same functions a click calls.
// Where the courier crossed town to get there, the ribbons from the last room have long faded (s.toasts = []).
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
function lightFingered(seed, hoard = false) {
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
  if (hoard) {
    takeItem(s, 'whistle');
    s.dialogue = null;
  }
  goScene(s, 'shop', 110);
  goScene(s, 'quay', 110);
  goScene(s, 'kitchen', 880);
  at(s, 500);
  giveHessa(s, 'ladle');
  choose(s, 1);
  sealRun(s);
  at(s, 560);
  lightLantern(s);
  s.dialogue = null;
  return s;
}

// Up to the loft, pay Captain Grey with Mags's own button, and carry Bram's seal home to the harbour office.
function sealRun(s) {
  goScene(s, 'loft', 900);
  at(s, 760);
  offerToGull(s, 'button');
  s.dialogue = null;
  goScene(s, 'kitchen', 80);
  goScene(s, 'quay', 396);
  goScene(s, 'office', 880);
  at(s, 600);
  giveBram(s, 'seal');
  choose(s, 0);
  s.dialogue = null;
  goScene(s, 'quay', 292);
  return s;
}

const SHOTS = {
  cover(seed) {
    const s = lightFingered(seed);
    at(s, 630, 1);
    tryBoarding(s);
    s.toasts = [];
    s.reveal = true;
    s.mouse = { x: 944, y: 446 };
    return s;
  },
  coverHoard(seed) {
    const s = lightFingered(seed, true);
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
    s.toasts = [];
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
    sealRun(s);
    goScene(s, 'shop', 880);
    giveWren(s, 'key');
    goScene(s, 'quay', 110);
    lightLantern(s);
    tryBoarding(s);
    s.mode = 'end';
    s.mouse = { x: 1010, y: 628 };
    return s;
  },
  loft(seed) {
    const s = quayStart(seed);
    goScene(s, 'kitchen', 880);
    goScene(s, 'loft', 900);
    at(s, 760, -1);
    talkTamsin(s);
    s.mouse = { x: 820, y: 140 };
    return s;
  },
  office(seed) {
    const s = quayStart(seed);
    goScene(s, 'office', 880);
    at(s, 560, 1);
    talkBram(s);
    s.mouse = { x: 470, y: 372 };
    return s;
  },
  map(seed) {
    const s = lightFingered(seed);
    s.mode = 'map';
    s.mouse = { x: 620, y: 230 };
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
