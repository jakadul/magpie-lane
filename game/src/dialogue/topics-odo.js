import { say, leaveChoice } from './dialogue-runner.js';
import { remember, recalls } from '../memory/npc-memory.js';
import { returnToOwner } from '../memory/mend-by-return.js';
import { settleWithBead } from '../memory/settle-with-bead.js';
import { tryBoarding } from '../story/ferry-boarding.js';
import { lightLantern } from '../story/lantern-oil.js';
import { countAct } from '../state/act-timeline.js';

// Odo the ferryman: sails at the ninth bell, never in the dark, never with a thief aboard. He remembers what he sees.
export function talkOdo(state) {
  if (!recalls(state, 'odo', 'met')) {
    remember(state, 'odo', { type: 'met' });
    say(state, 'odo', [
      'Last ferry to Farrow Isle goes at the ninth bell, courier.',
      "But the tower clock's been stuck at eight since Tuesday, and my lantern's dry.",
      "And that letter of yours wants Bram's harbour seal, or it doesn't cross.",
    ], odoChoices(state));
    return;
  }
  say(state, 'odo', odoOpener(state), odoChoices(state));
}

function odoOpener(state) {
  const it = state.items;
  if (recalls(state, 'odo', 'saw-take', 'boathook') && it.boathook.where === 'bag') return "That's my boathook under your wing, magpie. I saw.";
  if (recalls(state, 'odo', 'saw-other-take', 'specs') && it.specs.where === 'bag') return "Those are Wren's spectacles in your pocket. I saw you lift them.";
  if (recalls(state, 'odo', 'returned', 'boathook')) return 'Boathook back where it leans. I remember who put it there.';
  if (state.flags.lanternLit) return 'Lamp is burning. Now: is anybody in Saltmarrow missing anything?';
  if (state.clock.running) return `Clock's ticking again! ${state.clock.actsLeft} more acts and the ninth bell goes.`;
  return 'Still here, magpie? Clock is stuck, lamp is dry.';
}

function odoChoices(state) {
  return [
    { label: 'Ask about the lantern', run: (s) => say(s, 'odo', s.flags.lanternLit ? 'Burning bright. You did that.' : "Hessa keeps lamp oil up in the tea kitchen. She won't part with it for nothing.") },
    { label: 'Ask about the clock', run: (s) => say(s, 'odo', 'Young Pim minds the bell. Wren the clockmaker keeps the only key to the works.') },
    { label: 'Ask about my letter', run: (s) => say(s, 'odo', s.flags.letterSealed ? 'Anchor in the wax. That will cross.' : "Isle post needs Bram's seal. His office door is by the net crates.") },
    { label: 'Take me across', run: (s) => tryBoarding(s) },
    leaveChoice(),
  ];
}

export function giveOdo(state, id) {
  if (id === 'boathook') {
    returnToOwner(state, 'boathook');
    say(state, 'odo', "My boathook. Didn't think I'd see it again. I'll remember that.");
    countAct(state, 'Gave Odo his boathook', 'give');
    return;
  }
  if (id === 'oil') return lightLantern(state);
  if (id === 'bead') {
    if (settleWithBead(state, 'odo')) say(state, 'odo', "A bead for my trouble. Fair's fair.");
    else say(state, 'odo', 'Keep your bead. You owe me nothing.');
    return;
  }
  if (id === 'specs') return say(state, 'odo', "Not mine. Wren's. She's half blind without them.");
  say(state, 'odo', 'What would I want with that?');
}
