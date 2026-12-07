import { ITEMS } from '../items/item-catalog.js';
import { addToBag } from '../inventory/satchel.js';
import { remember } from './npc-memory.js';
import { toast } from '../ui/toast-queue.js';

// Asking first turns a theft into a loan: no gap opens, but the thing is owed back before the ninth bell.
export function lendTo(state, id, lender) {
  const s = state.items[id];
  s.where = 'bag';
  s.lent = true;
  addToBag(state, id);
  remember(state, lender, { type: 'lent', item: id });
  toast(state, `LENT: ${ITEMS[id].short.toUpperCase()} · BACK ON ITS HOOK BEFORE THE NINTH BELL`, 'lent');
}

export function giftTo(state, id, giver) {
  const s = state.items[id];
  if (s.where !== 'used') {
    s.where = 'bag';
    addToBag(state, id);
  }
  s.gifted = true;
  remember(state, giver, { type: 'gave', item: id });
  toast(state, `${ITEMS[id].short.toUpperCase()} IS YOURS NOW · GIVEN, NOT TAKEN`, 'mend');
}
