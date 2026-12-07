import { ITEMS } from '../items/item-catalog.js';
import { nameOf, FOLK_IDS } from '../actors/townsfolk.js';
import { openGaps, owedItems } from '../memory/gap-ledger.js';
import { recalls } from '../memory/npc-memory.js';
import { endingById, ENDINGS } from './ending-catalog.js';

// Decides how the evening ended and names the one avoidable reason when it went wrong.
export function decideEnding(state) {
  const gaps = openGaps(state);
  const owed = owedItems(state);
  const caught = FOLK_IDS.filter((who) => state.memory[who].some((e) => e.type === 'saw-take' || e.type === 'fed-gull')).length;
  const base = { acts: state.acts.length, gapsLeft: gaps.length + owed.length, caught, of: ENDINGS.length };
  const pick = (id, extra) => {
    const e = endingById(id);
    return { ...base, ending: e.n, title: e.title, grade: e.grade, ...extra };
  };
  if (state.flags.boarded) {
    return pick(caught === 0 ? 'honest' : 'forgiven', { won: true, cause: 'Nobody on the quay is missing a thing. Odo takes you across.' });
  }
  if (!state.flags.lanternLit) {
    return pick('dark', { won: false, cause: "Odo never sails with a dry lantern, and Hessa's oil never reached it." });
  }
  // Bram's seal sitting in a gull's nest is its own failure: the letter, not a theft, kept Mags ashore.
  const others = [...owed, ...gaps].filter((id) => state.flags.letterSealed || id !== 'seal');
  const blocker = others[0];
  if (!blocker && !state.flags.letterSealed) {
    return pick('unsealed', { won: false, cause: "Your letter never got Bram's seal, and Odo carries no unsealed post." });
  }
  const cause = blocker
    ? `${nameOf(ITEMS[blocker].owner)} was still missing ${ITEMS[blocker].article} at nine. Odo doesn't carry gaps.`
    : 'You were still on the quay when the bell rang. The ferry would not wait.';
  return pick('gap', { won: false, cause, grade: recalls(state, 'odo', 'saw-take') || caught ? 'LIGHT-FINGERED' : 'TOO LATE' });
}
