import { say, leaveChoice } from './dialogue-runner.js';
import { remember, recalls } from '../memory/npc-memory.js';
import { returnToOwner } from '../memory/mend-by-return.js';
import { countAct } from '../state/act-timeline.js';

// Pim the bell-boy: borrowed Hessa's ladle to muffle the bell for a nap, and it fell into the works.
export function talkPim(state) {
  const confessed = recalls(state, 'pim', 'confessed');
  if (!confessed) remember(state, 'pim', { type: 'confessed' });
  say(state, 'pim', pimOpener(state, confessed), pimChoices(state));
}

function pimOpener(state, confessed) {
  if (recalls(state, 'pim', 'told-on')) return 'Hessa came up the stairs shouting my name. Thanks a lot, magpie.';
  if (recalls(state, 'pim', 'kept-secret')) return "Hessa's got her ladle and she still thinks the clock ate it. You're all right, magpie.";
  if (state.clock.running) return "It's ticking! You'll give the ladle back to Hessa... won't you?";
  if (state.flags.clockOpen) return "You opened the case! It's wedged in the great wheel. Pull it out!";
  if (!confessed) return "Shh! Don't tell Hessa. I borrowed her ladle to muffle the bell for a nap, and it dropped into the clock works.";
  return "The ladle's still in the works. The clock won't budge till it's out.";
}

function pimChoices(state) {
  const list = [{ label: 'Ask how to open the clock', run: (s) => say(s, 'pim', "Wren's brass key opens the case. She never lends it. Not to anyone. Unless she likes you.") }];
  if (!recalls(state, 'pim', 'promised')) {
    list.push({ label: 'Promise to keep his secret', note: 'Pim will remember', run: (s) => { remember(s, 'pim', { type: 'promised' }); say(s, 'pim', "You won't tell? Swear on your feathers? Then I'll remember you kindly."); } });
  }
  list.push(leaveChoice());
  return list;
}

export function givePim(state, id) {
  if (id === 'whistle') {
    returnToOwner(state, 'whistle');
    say(state, 'pim', 'My whistle! I thought the ghost of the tower had it.');
    countAct(state, 'Gave Pim his whistle', 'give');
    return;
  }
  if (id === 'ladle') return say(state, 'pim', "Not to me! It's Hessa's. Take it back to the kitchen.");
  say(state, 'pim', "Not mine. Unless it's cake.");
}
