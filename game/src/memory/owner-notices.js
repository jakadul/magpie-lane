import { ITEMS } from '../items/item-catalog.js';
import { folkIn, nameOf } from '../actors/townsfolk.js';
import { openGaps } from './gap-ledger.js';
import { remember, recalls } from './npc-memory.js';
import { toast } from '../ui/toast-queue.js';

// When Mags walks into a room, its owner looks at the empty hook or shelf. A gap noticed is a gap remembered.
export function noticeGapsOnEnter(state) {
  const here = folkIn(state.scene);
  for (const id of openGaps(state)) {
    const it = ITEMS[id];
    if (!it.home || it.home.scene !== state.scene || !here.includes(it.owner)) continue;
    if (recalls(state, it.owner, 'saw-take', id) || recalls(state, it.owner, 'noticed', id)) continue;
    remember(state, it.owner, { type: 'noticed', item: id });
    toast(state, `${nameOf(it.owner).toUpperCase()} NOTICES THE EMPTY SPOT WHERE THE ${it.short.toUpperCase()} WAS`, 'gap');
  }
}
