import { ITEMS } from '../items/item-catalog.js';
import { nameOf } from '../actors/townsfolk.js';
import { openGaps, owedItems } from '../memory/gap-ledger.js';
import { remember } from '../memory/npc-memory.js';
import { say } from '../dialogue/dialogue-runner.js';
import { countAct } from '../state/act-timeline.js';
import { ringNinth } from './bell-clock.js';

// Odo's four conditions for the last ferry: a lit lantern, a sealed letter, a running clock,
// and nobody in town missing anything.
export function tryBoarding(state) {
  if (!state.flags.lanternLit) {
    say(state, 'odo', "Not in the dark, magpie. Bring oil for my lantern first.");
    return false;
  }
  if (!state.flags.letterSealed) {
    remember(state, 'odo', { type: 'refused-post' });
    say(state, 'odo', "Isle post crosses with Bram's seal on it or not at all. Harbour office, by the net crates.");
    return false;
  }
  const blockers = [...owedItems(state), ...openGaps(state)];
  if (blockers.length) {
    const it = ITEMS[blockers[0]];
    remember(state, 'odo', { type: 'refused', item: blockers[0] });
    say(state, 'odo', `${nameOf(it.owner)} is missing ${it.article}, and word travels on the quay. I don't carry gaps across the water.`);
    return false;
  }
  if (!state.clock.running) {
    say(state, 'odo', 'No ninth bell, no sailing. Get that tower clock going.');
    return false;
  }
  state.flags.boarded = true;
  remember(state, 'odo', { type: 'boarded' });
  say(state, 'odo', 'Aboard, then. Nobody here is missing a thing. Hold on to your letter.');
  countAct(state, 'Boarded the last ferry', 'board');
  ringNinth(state);
  return true;
}
