import { say, leaveChoice } from './dialogue-runner.js';
import { remember, recalls } from '../memory/npc-memory.js';
import { isGap } from '../memory/gap-ledger.js';
import { returnToOwner } from '../memory/mend-by-return.js';
import { settleWithBead } from '../memory/settle-with-bead.js';
import { sealLetter } from '../story/letter-seal.js';
import { countAct } from '../state/act-timeline.js';

// Bram the harbour-master: no letter crosses to the Isle without his seal, and his seal went missing on Monday.
export function talkBram(state) {
  const first = !recalls(state, 'bram', 'met');
  if (first) remember(state, 'bram', { type: 'met' });
  say(state, 'bram', bramOpener(state, first), bramChoices(state));
}

function bramOpener(state, first) {
  if (recalls(state, 'bram', 'saw-take', 'tidebook') && isGap(state, 'tidebook')) return 'My tide book, under your wing! I saw that. Put it back on the shelf.';
  if (state.flags.letterSealed) return 'Your letter has the anchor on it. Odo cannot refuse it now. Off you go.';
  if (isGap(state, 'seal')) return first
    ? ["Harbour office. Shut. My seal's gone since Monday, and without it not one letter crosses to the Isle.", 'Some thief took it off my desk. Some grey, feathered thief.']
    : 'Still no seal, still no post. Have you seen a grey gull with my seal?';
  return 'Seal on the desk, all right with the world.';
}

function bramChoices(state) {
  return [
    { label: 'Ask about the seal', run: (s) => say(s, 'bram', "Brass, with an anchor. A gull had it off my sill on Monday. Tamsin's loft is thick with gulls, above Hessa's kitchen.") },
    { label: 'Ask about Isle post', run: (s) => say(s, 'bram', "Isle law: no seal, no crossing. Odo won't take a letter without my anchor in the wax.") },
    leaveChoice(),
  ];
}

export function giveBram(state, id) {
  if (id === 'seal') {
    returnToOwner(state, 'seal');
    const sealed = sealLetter(state);
    countAct(state, "Returned Bram's seal", 'give');
    if (state.end) return;
    say(state, 'bram', sealed ? 'My seal! And your letter gets the first stamp. Who had it?' : 'My seal! Who had it, then?', [
      { label: 'A gull, in the net loft', note: 'the truth', run: (s) => afterSeal(s, true) },
      { label: 'Tamsin took it', note: 'Tamsin will hear of it', run: (s) => afterSeal(s, false) },
    ]);
    return;
  }
  if (id === 'tidebook') {
    returnToOwner(state, 'tidebook');
    say(state, 'bram', 'Back on the shelf. I saw it go, and I see it back. I will remember that.');
    countAct(state, "Returned Bram's tide book", 'give');
    return;
  }
  if (id === 'letter') {
    if (state.flags.letterSealed) return say(state, 'bram', 'Already sealed. Anchor and all.');
    if (isGap(state, 'seal')) return say(state, 'bram', 'Seal it with what? My thumb? Find my seal first.');
    sealLetter(state);
    return say(state, 'bram', 'There. Anchor in the wax. Safe crossing.');
  }
  if (id === 'bead') {
    if (settleWithBead(state, 'bram')) say(state, 'bram', 'Sea-glass for my trouble. Logged and settled.');
    else say(state, 'bram', 'Keep your bead. You owe the harbour nothing.');
    return;
  }
  say(state, 'bram', 'Not harbour property. Take it to whoever is missing it.');
}

// Blaming Tamsin is a lie, and word travels on the quay: she will know by supper.
function afterSeal(state, truth) {
  if (truth) {
    remember(state, 'bram', { type: 'told-truth' });
    say(state, 'bram', "That gull! I'll have Tamsin net him. Thank you, courier. I'll remember who brought it home.");
  } else {
    remember(state, 'bram', { type: 'blamed', item: 'seal' });
    remember(state, 'tamsin', { type: 'blamed', item: 'seal' });
    say(state, 'bram', 'Tamsin? Forty years I have known her. Well. I will have words with her.');
  }
}
