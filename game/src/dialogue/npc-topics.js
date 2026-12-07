import { talkOdo, giveOdo } from './topics-odo.js';
import { talkWren, giveWren } from './topics-wren.js';
import { talkPim, givePim } from './topics-pim.js';
import { talkHessa, giveHessa } from './topics-hessa.js';

// Routes "talk to" and "give to" to each townsperson's own script.
const TALK = { odo: talkOdo, wren: talkWren, pim: talkPim, hessa: talkHessa };
const GIVE = { odo: giveOdo, wren: giveWren, pim: givePim, hessa: giveHessa };

export function talkTo(state, who) {
  const fn = TALK[who];
  if (fn) fn(state);
}

export function giveTo(state, who, id) {
  const fn = GIVE[who];
  if (fn) fn(state, id);
}
