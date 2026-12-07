import { ITEMS } from '../items/item-catalog.js';
import { nameOf, folkIn } from '../actors/townsfolk.js';
import { removeFromBag, addToBag } from '../inventory/satchel.js';
import { remember } from '../memory/npc-memory.js';
import { say } from '../dialogue/dialogue-runner.js';
import { countAct } from '../state/act-timeline.js';
import { toast } from '../ui/toast-queue.js';
import { pluck } from '../sound/sound-board.js';

// Captain Grey, the loft gull, is a thief like Mags but without the conscience. He sits on Bram's seal and
// trades only shiny for shiny. Pay him with something of your own and nobody misses anything; pay him with
// something of someone else's and a new gap opens that no hand can return: the gull has it now.
export const SHINY = ['button', 'thimble', 'bead', 'key', 'specs', 'seal'];

export function offerToGull(state, id) {
  const it = ITEMS[id];
  if (state.items.seal.where !== 'nest') {
    say(state, 'mags', 'Captain Grey has nothing I want any more. He is admiring his new treasure.');
    return true;
  }
  if (!SHINY.includes(id)) {
    say(state, 'mags', `Captain Grey looks at the ${it.short} and yawns. Gulls only trade shiny for shiny.`);
    return true;
  }
  if (id === 'bead') {
    say(state, 'mags', "Not the bead. That's for owing someone, not for paying a gull.");
    return true;
  }
  removeFromBag(state, id);
  state.items[id].where = 'gull';
  state.items.seal.where = 'bag';
  addToBag(state, 'seal');
  pluck();
  const watchers = folkIn(state.scene);
  if (it.owner === 'mags') {
    for (const w of watchers) remember(state, w, { type: 'traded-own', item: id });
    toast(state, `CAPTAIN GREY TAKES YOUR ${it.short.toUpperCase()} · DROPS THE SEAL`, 'mend');
    say(state, 'tamsin', [`Your own ${it.short}, for Bram's seal? That's a fair magpie.`, "Bram will cry into his moustache. Go on, he's at the harbour office."]);
  } else {
    for (const w of watchers) remember(state, w, { type: w === it.owner ? 'fed-gull' : 'saw-other-take', item: id });
    toast(state, `THE GULL HAS ${nameOf(it.owner).toUpperCase()}'S ${it.short.toUpperCase()} NOW`, 'gap');
    say(state, it.owner === 'tamsin' && watchers.includes('tamsin') ? 'tamsin' : 'mags', it.owner === 'tamsin'
      ? ["My thimble! You fed my mother's thimble to that bird!", "I'll remember that, magpie. Every stitch."]
      : `${nameOf(it.owner)}'s ${it.short} is up in a gull's nest now. Nobody can hand that back.`);
  }
  countAct(state, `Traded ${it.name} to the gull for the seal`, 'trade');
  return true;
}
