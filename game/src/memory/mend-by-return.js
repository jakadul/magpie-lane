import { ITEMS } from '../items/item-catalog.js';
import { nameOf } from '../actors/townsfolk.js';
import { removeFromBag } from '../inventory/satchel.js';
import { remember } from './npc-memory.js';
import { toast } from '../ui/toast-queue.js';

// Handing a thing back to its owner closes the gap, and the owner remembers who closed it.
export function returnToOwner(state, id) {
  const it = ITEMS[id];
  const s = state.items[id];
  const wasLent = s.lent;
  removeFromBag(state, id);
  s.where = it.returnTo === 'owner' ? 'owner' : 'home';
  s.lent = false;
  remember(state, it.owner, { type: wasLent ? 'paid-back' : 'returned', item: id });
  toast(state, `${nameOf(it.owner).toUpperCase()} HAS THE ${it.short.toUpperCase()} BACK · GAP MENDED`, 'mend');
}
