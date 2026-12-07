import { folkIn } from '../actors/townsfolk.js';
import { ITEMS, STRAY_PLACES } from '../items/item-catalog.js';
import { remember } from './npc-memory.js';

// Whoever stands in the scene sees what Mags lifts. The owner remembers a theft; anyone else remembers gossip.
export function witnessTake(state, id, from) {
  const seen = [];
  for (const who of folkIn(state.scene)) {
    let type = who === ITEMS[id].owner ? 'saw-take' : 'saw-other-take';
    if (STRAY_PLACES.includes(from)) type = 'saw-free';
    remember(state, who, { type, item: id });
    seen.push(who);
  }
  return seen;
}
