import { SCENES, SCENE_IDS } from '../scenes/scene-registry.js';
import { ITEMS, ITEM_IDS } from '../items/item-catalog.js';
import { FOLK_IDS } from '../actors/townsfolk.js';
import { ENDINGS } from '../story/ending-catalog.js';

// The evening in numbers, read from the state: places found, things looked at, deeds people remember,
// gaps mended. Nothing here is stored; it is all counted from what already happened.
export function tally(state) {
  let hotspots = FOLK_IDS.length + ITEM_IDS.filter((id) => ITEMS[id].home).length;
  for (const id of SCENE_IDS) hotspots += SCENES[id].things(state).length;
  let deeds = 0;
  let mended = 0;
  for (const who of FOLK_IDS) {
    for (const e of state.memory[who]) {
      if (e.since || e.type === 'met') continue;
      deeds += 1;
      if (e.type === 'returned' || e.type === 'paid-back' || e.type === 'settled') mended += 1;
    }
  }
  return {
    scenes: (state.visited || []).length,
    scenesAll: SCENE_IDS.length,
    read: (state.read || []).length,
    readAll: hotspots,
    deeds,
    mended,
    endings: ENDINGS.length,
    folk: FOLK_IDS.length,
    rereads: state.rereads || 0,
  };
}

// Every hotspot Mags has looked at, taken, talked to or used counts once.
export function markRead(state, id) {
  if (state.read && !state.read.includes(id)) state.read.push(id);
}
