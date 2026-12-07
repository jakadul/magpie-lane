import { ITEMS } from '../items/item-catalog.js';
import { say } from '../dialogue/dialogue-runner.js';
import { giveTo } from '../dialogue/npc-topics.js';

// Use the held item on something. Only what the story asks for works; the rest gets an honest "no",
// so the puzzles are solved by listening, not by rubbing everything on everything.
export function useSelectedOn(state, hs) {
  const id = state.selected;
  if (!id) return;
  state.selected = null;
  if (hs.kind === 'npc') return giveTo(state, hs.npc, id);
  if (hs.onItem && hs.onItem(state, id)) return;
  say(state, 'mags', refusal(ITEMS[id], hs));
}

function refusal(it, hs) {
  const name = (hs.label || 'that').toLowerCase();
  return `Rub the ${it.short} on the ${name}? No. Nobody in Saltmarrow ever asked for that.`;
}
