import { say, leaveChoice } from './dialogue-runner.js';
import { remember, recalls } from '../memory/npc-memory.js';
import { isGap } from '../memory/gap-ledger.js';
import { returnToOwner } from '../memory/mend-by-return.js';
import { settleWithBead } from '../memory/settle-with-bead.js';
import { countAct } from '../state/act-timeline.js';

// Tamsin the net-mender: forty years in the loft, one silver thimble, and a gull she pretends not to love.
export function talkTamsin(state) {
  const first = !recalls(state, 'tamsin', 'met');
  if (first) remember(state, 'tamsin', { type: 'met' });
  say(state, 'tamsin', tamsinOpener(state, first), tamsinChoices(state));
}

function tamsinOpener(state, first) {
  const th = state.items.thimble;
  if (th.where === 'gull') return 'My mother’s thimble, up in that nest. I see it glint every time I look up. So do you, I hope.';
  if (recalls(state, 'tamsin', 'saw-take', 'thimble') && isGap(state, 'thimble')) return 'That thimble in your satchel is mine, magpie. I watched you lift it.';
  if (recalls(state, 'tamsin', 'traded-own')) return 'A magpie who pays with her own buttons. I’ll tell the whole quay about you.';
  if (first) return ['Mind the nets, courier. And mind Captain Grey on the beam: he takes anything that shines.', "He's been sitting on Bram's harbour seal since Monday, the old pirate."];
  return 'Still here? Grey is still on that nest, if you came for the seal.';
}

function tamsinChoices(state) {
  return [
    { label: "Ask about the gull's nest", run: (s) => say(s, 'tamsin', "Half the harbour's in that nest. Grey won't give a thing up for free. Shiny for shiny, that's his law.") },
    { label: 'Ask about the thimble', run: (s) => say(s, 'tamsin', "My mother's. Silver. Shines like a gull's dream, which is why it stays in my basket.") },
    leaveChoice(),
  ];
}

export function giveTamsin(state, id) {
  if (id === 'thimble') {
    returnToOwner(state, 'thimble');
    say(state, 'tamsin', 'Back in my basket. You had it, and you brought it back. I will remember both.');
    countAct(state, "Returned Tamsin's thimble", 'give');
    return;
  }
  if (id === 'bead') {
    if (settleWithBead(state, 'tamsin')) say(state, 'tamsin', 'Sea-glass for silver. Not the same, but it is honest. We are square.');
    else say(state, 'tamsin', 'Keep your bead. You owe me nothing.');
    return;
  }
  if (id === 'seal') return say(state, 'tamsin', "That's Bram's. Take it down to the harbour office before he bursts.");
  say(state, 'tamsin', "Not mine, courier. Captain Grey might fancy it, if it shines.");
}
