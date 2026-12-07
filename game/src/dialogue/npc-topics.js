import { talkOdo, giveOdo } from './topics-odo.js';
import { talkWren, giveWren } from './topics-wren.js';
import { talkPim, givePim } from './topics-pim.js';
import { talkHessa, giveHessa } from './topics-hessa.js';
import { talkTamsin, giveTamsin } from './topics-tamsin.js';
import { talkBram, giveBram } from './topics-bram.js';

import { markRead } from '../state/progress-tally.js';

// Routes "talk to" and "give to" to each townsperson's own script.
const TALK = { odo: talkOdo, wren: talkWren, pim: talkPim, hessa: talkHessa, tamsin: talkTamsin, bram: talkBram };
const GIVE = { odo: giveOdo, wren: giveWren, pim: givePim, hessa: giveHessa, tamsin: giveTamsin, bram: giveBram };

export function talkTo(state, who) {
  markRead(state, `npc-${who}`);
  const fn = TALK[who];
  if (fn) fn(state);
}

export function giveTo(state, who, id) {
  markRead(state, `npc-${who}`);
  const fn = GIVE[who];
  if (fn) fn(state, id);
}
