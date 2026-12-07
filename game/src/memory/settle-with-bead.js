import { ITEMS } from '../items/item-catalog.js';
import { nameOf } from '../actors/townsfolk.js';
import { removeFromBag } from '../inventory/satchel.js';
import { gapsOf } from './gap-ledger.js';
import { remember } from './npc-memory.js';
import { toast } from '../ui/toast-queue.js';

// Some gaps cannot be handed back (the oil is burning in the lantern). The sea-glass bead pays for one of them.
export function settleWithBead(state, owner) {
  const gaps = gapsOf(state, owner);
  const id = gaps.find((g) => state.items[g].where === 'used') || gaps.find((g) => state.items[g].where !== 'bag');
  if (!id) return null;
  state.items[id].settled = true;
  removeFromBag(state, 'bead');
  state.items.bead.where = 'given';
  remember(state, owner, { type: 'settled', item: id });
  toast(state, `THE BEAD SETTLES ${nameOf(owner).toUpperCase()}'S ${ITEMS[id].short.toUpperCase()}`, 'mend');
  return id;
}
