import { remember } from '../memory/npc-memory.js';
import { toast } from '../ui/toast-queue.js';
import { mendChime } from '../sound/sound-board.js';

// Isle post crosses only with the harbour seal pressed into the wax. Odo checks it at the gangplank.
export function sealLetter(state) {
  if (state.flags.letterSealed) return false;
  if (!state.bag.includes('letter')) return false;
  state.flags.letterSealed = true;
  remember(state, 'bram', { type: 'sealed', item: 'letter' });
  toast(state, 'YOUR LETTER IS SEALED FOR FARROW ISLE', 'mend');
  mendChime();
  return true;
}

export function letterLook(state) {
  return state.flags.letterSealed
    ? "My letter for Farrow Isle, with Bram's anchor pressed into the wax. Odo can't refuse it now."
    : 'The letter I carry for Farrow Isle. Isle post crosses only with the harbour seal on it.';
}
