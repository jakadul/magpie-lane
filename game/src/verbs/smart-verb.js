import { ITEMS } from '../items/item-catalog.js';
import { nameOf, folkIn } from '../actors/townsfolk.js';

// One click does the obvious thing; the cursor says what that is before you click, and who will mind.
export function verbFor(state, hs) {
  const held = state.selected ? ITEMS[state.selected] : null;
  if (hs.kind === 'exit') return { verb: 'exit', label: hs.label };
  if (held) {
    if (hs.kind === 'npc') return { verb: 'use', label: `Give ${held.short} to ${nameOf(hs.npc)}` };
    return { verb: 'use', label: `Use ${held.short} on ${hs.label.toLowerCase()}` };
  }
  if (hs.kind === 'npc') return { verb: 'talk', label: `Talk to ${hs.label}` };
  if (hs.kind === 'item') {
    const it = ITEMS[hs.item];
    let warn = null;
    if (it.owner !== 'mags') {
      warn = folkIn(state.scene).includes(it.owner) ? `${nameOf(it.owner)} is watching` : `${nameOf(it.owner)} will miss it`;
    }
    return { verb: 'take', label: `Take ${it.name}`, warn };
  }
  if (hs.operate) return { verb: 'operate', label: hs.verbLabel || hs.label };
  return { verb: 'look', label: `Look at ${hs.label.toLowerCase()}` };
}
