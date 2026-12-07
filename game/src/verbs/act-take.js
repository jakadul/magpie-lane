import { ITEMS, STRAY_PLACES } from '../items/item-catalog.js';
import { nameOf, folkIn } from '../actors/townsfolk.js';
import { addToBag } from '../inventory/satchel.js';
import { witnessTake } from '../memory/witness-check.js';
import { countAct } from '../state/act-timeline.js';
import { markRead } from '../state/progress-tally.js';
import { toast } from '../ui/toast-queue.js';
import { say } from '../dialogue/dialogue-runner.js';
import { afterTaking } from '../story/clock-case.js';
import { pluck, gapThud } from '../sound/sound-board.js';

// Take: the thing goes into the satchel, a gap opens where it lived, and whoever is watching remembers.
export function takeItem(state, id) {
  const it = ITEMS[id];
  const s = state.items[id];
  const from = s.where;
  markRead(state, `item-${id}`);
  s.where = 'bag';
  addToBag(state, id);
  pluck();
  const seen = witnessTake(state, id, from);
  const stray = STRAY_PLACES.includes(from);
  if (it.owner !== 'mags') {
    const ownerHere = folkIn(state.scene).includes(it.owner);
    if (stray) toast(state, `${nameOf(it.owner).toUpperCase()} STILL MISSES THE ${it.short.toUpperCase()}`, 'gap');
    else toast(state, `${nameOf(it.owner).toUpperCase()} WILL MISS THE ${it.short.toUpperCase()}`, 'gap');
    gapThud();
    if (ownerHere && !stray) say(state, it.owner, ownerShout(it));
    else if (seen.length && !stray) say(state, seen[0], `I saw that. That's ${nameOf(it.owner)}'s ${it.short}.`);
  }
  countAct(state, `Took ${it.name}`, stray ? 'free' : 'take');
  afterTaking(state, id, from);
}

function ownerShout(it) {
  return `Oi! That's my ${it.short}. I saw that, magpie — and I won't forget it.`;
}
