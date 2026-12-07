import { say, leaveChoice } from './dialogue-runner.js';
import { remember, recalls } from '../memory/npc-memory.js';
import { isGap } from '../memory/gap-ledger.js';
import { returnToOwner } from '../memory/mend-by-return.js';
import { giftTo } from '../memory/lend-and-owe.js';
import { settleWithBead } from '../memory/settle-with-bead.js';
import { countAct } from '../state/act-timeline.js';

// Hessa the cook: her ladle went missing on Tuesday. She keeps the lamp oil, and she keeps score.
export function talkHessa(state) {
  say(state, 'hessa', hessaOpener(state), hessaChoices(state));
}

function hessaOpener(state) {
  const it = state.items;
  for (const id of ['oil', 'kettle']) {
    if (recalls(state, 'hessa', 'saw-take', id) && isGap(state, id)) return `I saw that, magpie. My ${id === 'oil' ? 'lamp oil' : 'kettle'} goes back on my shelf.`;
  }
  if (isGap(state, 'ladle')) return "Ladle's been gone since Tuesday. Can't stir supper with a spoon the size of a thimble.";
  if (it.oil.gifted && it.oil.where === 'bag') return "Mind that oil, it's the last of the jar. Odo's lantern, is it?";
  return 'Ladle home, supper on. Sit, if you have the time. You never do, you couriers.';
}

function hessaChoices(state) {
  return [
    { label: 'Ask for the lamp oil', run: askForOil },
    { label: 'Ask about the missing ladle', run: (s) => say(s, 'hessa', isGap(s, 'ladle') ? "Went Tuesday. Someone small with sticky fingers, I'd wager. Not you. You've only just landed." : 'Back on its hook, thanks to you.') },
    leaveChoice(),
  ];
}

function askForOil(state) {
  const oil = state.items.oil;
  if (oil.where !== 'home') return say(state, 'hessa', oil.gifted ? "You've had the last of it, love." : "You've had it already, and I never said yes.");
  if (isGap(state, 'ladle')) return say(state, 'hessa', "Oil's for frying. Bring me my ladle and we'll talk.");
  giftTo(state, 'oil', 'hessa');
  say(state, 'hessa', 'Here, take the oil. For bringing my ladle home.');
}

export function giveHessa(state, id) {
  if (id === 'ladle') {
    returnToOwner(state, 'ladle');
    countAct(state, "Returned Hessa's ladle", 'give');
    if (state.end) return;
    say(state, 'hessa', 'My ladle! Where on earth was it?', [
      { label: 'Pim hid it in the clock', note: 'Pim will remember', run: (s) => afterLadle(s, true) },
      { label: 'The clock swallowed it', note: "keeps Pim's secret", run: (s) => afterLadle(s, false) },
    ]);
    return;
  }
  if (id === 'oil' || id === 'kettle') {
    returnToOwner(state, id);
    say(state, 'hessa', 'Back on my shelf where it belongs. I saw it go, and I see it back.');
    countAct(state, `Returned Hessa's ${id === 'oil' ? 'oil' : 'kettle'}`, 'give');
    return;
  }
  if (id === 'bead') {
    if (settleWithBead(state, 'hessa')) say(state, 'hessa', "A bead for the oil. That's fair, love. We're square.");
    else say(state, 'hessa', 'Keep your bead. You owe me nothing.');
    return;
  }
  say(state, 'hessa', "Not mine, love. Take it to whoever's missing it.");
}

// Telling on Pim is true, and Pim will remember it. Covering for him is kind, and Hessa will never know.
function afterLadle(state, toldOnPim) {
  if (toldOnPim) {
    remember(state, 'hessa', { type: 'told-on' });
    remember(state, 'pim', { type: 'told-on' });
  } else {
    remember(state, 'pim', { type: 'kept-secret' });
  }
  const oil = state.items.oil;
  const lead = toldOnPim ? 'Pim! That boy. I will have words with him.' : 'Swallowed by a clock. What a town.';
  if (oil.where === 'home') {
    giftTo(state, 'oil', 'hessa');
    say(state, 'hessa', [lead, "Here, take the oil. It's yours, given, not taken."]);
  } else if (isGap(state, 'oil')) {
    giftTo(state, 'oil', 'hessa');
    say(state, 'hessa', [lead, "And that oil you pinched? Keep it. Call it square."]);
  } else {
    say(state, 'hessa', lead);
  }
}
