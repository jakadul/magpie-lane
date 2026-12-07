import { say, leaveChoice } from './dialogue-runner.js';
import { remember, recalls } from '../memory/npc-memory.js';
import { returnToOwner } from '../memory/mend-by-return.js';
import { lendTo } from '../memory/lend-and-owe.js';
import { settleWithBead } from '../memory/settle-with-bead.js';
import { countAct } from '../state/act-timeline.js';

// Wren the clockmaker: half blind until her spectacles come home, and the only one who can lend the winding key.
export function talkWren(state) {
  const first = !recalls(state, 'wren', 'met');
  if (first) remember(state, 'wren', { type: 'met' });
  say(state, 'wren', wrenOpener(state, first), wrenChoices(state));
}

function wrenOpener(state, first) {
  const key = state.items.key;
  const seesAgain = state.items.specs.where === 'owner';
  if (recalls(state, 'wren', 'saw-take', 'key') && key.where === 'bag' && !key.lent) return 'My winding key! I saw that, little magpie. Hook it back where it lives.';
  if (!seesAgain) return first
    ? "Who's there? I can't see a thing. Left my spectacles on the quay this morning, on the net crate."
    : 'Still a blur, you. Find my spectacles. The quay, on the net crate.';
  if (key.lent && key.where === 'bag') return state.clock.running
    ? 'I can hear the tower ticking from here! Now, my key. Back on its hook before nine.'
    : 'Mind my key. Back on its hook before the ninth bell.';
  if (recalls(state, 'wren', 'paid-back', 'key')) return 'Key home before nine. You keep your word, magpie.';
  return 'Now I can see who is in my shop. A magpie! The honest kind, it seems.';
}

function wrenChoices(state) {
  return [
    { label: 'Ask to borrow the winding key', note: 'lent, back by nine', run: askForKey },
    { label: 'Ask about the stuck clock', run: (s) => say(s, 'wren', "Something's jammed in the works. Something soft: it went 'clonk', not 'clank'. Ask the bell-boy.") },
    leaveChoice(),
  ];
}

function askForKey(state) {
  const key = state.items.key;
  if (key.where !== 'home') return say(state, 'wren', key.lent ? "You've already got it. Bring it back before nine." : 'You have it already, and you never asked.');
  if (state.items.specs.where !== 'owner') return say(state, 'wren', 'Lend my only key to a blur? Bring me my spectacles first.');
  lendTo(state, 'key', 'wren');
  say(state, 'wren', 'For bringing my eyes back? Take it. Lent, mind: back on that hook before the ninth bell.');
  countAct(state, "Borrowed Wren's winding key", 'lend');
}

export function giveWren(state, id) {
  if (id === 'specs') {
    returnToOwner(state, 'specs');
    say(state, 'wren', ['My spectacles! Oh, you are smaller than you sound.', "Thank you, magpie. Wren doesn't forget a kindness."]);
    countAct(state, 'Gave Wren her spectacles', 'give');
    return;
  }
  if (id === 'key' || id === 'cuckoo') {
    const lent = state.items[id].lent;
    returnToOwner(state, id);
    say(state, 'wren', lent ? 'Back on its hook, and before nine. I will remember that.' : 'Hm. Back where it lives. I saw it leave, mind.');
    countAct(state, `Returned Wren's ${id === 'key' ? 'key' : 'cuckoo'}`, 'give');
    return;
  }
  if (id === 'bead') {
    if (settleWithBead(state, 'wren')) say(state, 'wren', 'A bead for my trouble. We are square.');
    else say(state, 'wren', 'Keep your bead, dear. You owe me nothing.');
    return;
  }
  say(state, 'wren', "That's not mine, dear. Take it to whoever is missing it.");
}
