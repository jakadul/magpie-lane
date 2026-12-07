import { ITEMS } from '../items/item-catalog.js';
import { nameOf, FOLK_IDS } from '../actors/townsfolk.js';
import { openGaps, owedItems } from '../memory/gap-ledger.js';
import { recalls } from '../memory/npc-memory.js';

// Decides how the evening ended and names the one avoidable reason when it went wrong.
export function decideEnding(state) {
  const gaps = openGaps(state);
  const owed = owedItems(state);
  const caught = FOLK_IDS.filter((who) => state.memory[who].some((e) => e.type === 'saw-take')).length;
  const base = { acts: state.acts.length, gapsLeft: gaps.length + owed.length, caught };
  if (state.flags.boarded) {
    return {
      ...base,
      won: true,
      title: 'THE LAST FERRY LEAVES SALTMARROW',
      cause: 'Nobody on the quay is missing a thing. Odo takes you across.',
      grade: caught === 0 ? 'HONEST MAGPIE' : 'FORGIVEN MAGPIE',
    };
  }
  if (!state.flags.lanternLit) {
    return {
      ...base,
      won: false,
      title: 'THE NINTH BELL RANG OVER A DARK QUAY',
      cause: "Odo never sails with a dry lantern, and Hessa's oil never reached it.",
      grade: 'STILL ON THE QUAY',
    };
  }
  const blocker = owed[0] || gaps[0];
  const cause = blocker
    ? `${nameOf(ITEMS[blocker].owner)} was still missing ${ITEMS[blocker].article} at nine. Odo doesn't carry gaps.`
    : 'You were still on the quay when the bell rang. The ferry would not wait.';
  return { ...base, won: false, title: 'THE FERRY LEFT WITHOUT YOU', cause, grade: recalls(state, 'odo', 'saw-take') ? 'LIGHT-FINGERED' : 'TOO LATE' };
}
