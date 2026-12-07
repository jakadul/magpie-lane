import { openGaps, owedItems } from '../memory/gap-ledger.js';
import { ITEMS } from '../items/item-catalog.js';
import { nameOf } from '../actors/townsfolk.js';

// What Mags is thinking about right now, read from the state of the town (shown when nobody is talking).
export function objectiveLine(state) {
  const f = state.flags;
  const it = state.items;
  if (!state.memory.odo.length) return 'The last ferry to Farrow Isle sails at the ninth bell. Better find the ferryman.';
  if (it.seal.where === 'bag') return "Bram's harbour seal. His office door is on the quay, by the net crates.";
  if (!state.clock.running) {
    if (it.key.where === 'bag' && !f.clockOpen) return "Wren's winding key. The tower clock's case should open with it.";
    if (f.clockOpen) return "Hessa's ladle is jammed in the clock works. Pull it out and the clock runs again.";
    if (it.specs.where === 'bag') return "Wren can't see without these spectacles. The clock shop is west along the quay.";
    return 'The tower clock is stuck at eight. Somebody in town knows why.';
  }
  const owed = owedItems(state);
  if (owed.length) return `${nameOf(ITEMS[owed[0]].owner)}'s ${ITEMS[owed[0]].short} is lent, not given. It must go home before nine.`;
  if (!f.lanternLit) return it.oil.where === 'bag' ? "Oil for Odo's lantern. Then aboard, before the bell." : "Odo's lantern still needs oil, and Hessa still needs her ladle.";
  if (!f.letterSealed) return it.seal.where === 'nest'
    ? "My letter needs Bram's seal, and a gull has it. Tamsin's net loft, up the stair from Hessa's kitchen."
    : 'My letter still wants the harbour seal. Bram is in the harbour office.';
  const gaps = openGaps(state);
  if (gaps.length) return `${nameOf(ITEMS[gaps[0]].owner)} still misses ${ITEMS[gaps[0]].article}. Odo won't carry a gap.`;
  return 'Nobody is missing anything. Ask Odo to take you across.';
}
