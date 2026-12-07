import { hasItem, removeFromBag } from '../inventory/satchel.js';
import { isGap } from '../memory/gap-ledger.js';
import { remember } from '../memory/npc-memory.js';
import { say } from '../dialogue/dialogue-runner.js';
import { countAct } from '../state/act-timeline.js';
import { toast } from '../ui/toast-queue.js';

// Oil in Odo's lantern. If the oil was taken rather than given, the gap now burns where nobody can return it.
export function lightLantern(state) {
  if (!hasItem(state, 'oil')) {
    say(state, 'mags', "The lantern's dry as a biscuit. It needs oil.");
    return;
  }
  removeFromBag(state, 'oil');
  state.items.oil.where = 'used';
  state.flags.lanternLit = true;
  remember(state, 'odo', { type: 'lit-lantern' });
  toast(state, 'THE QUAY LANTERN IS LIT', 'mend');
  say(state, 'odo', isGap(state, 'oil')
    ? ["That's a fine flame.", "Hessa's oil, is it? Did she give it to you, or did you take it?"]
    : ["That's a fine flame. Hessa's oil — she must like you."]);
  countAct(state, "Lit Odo's lantern", 'use');
}
