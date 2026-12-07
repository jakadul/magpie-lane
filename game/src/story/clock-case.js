import { remember } from '../memory/npc-memory.js';
import { say } from '../dialogue/dialogue-runner.js';
import { countAct } from '../state/act-timeline.js';
import { startClock } from './bell-clock.js';

// The tower clock's case opens only with Wren's winding key. Inside, Pim's secret is jammed in the great wheel.
export function openClockCase(state) {
  if (state.flags.clockOpen) {
    say(state, 'mags', 'The case is already open.');
    return;
  }
  state.flags.clockOpen = true;
  remember(state, 'pim', { type: 'saw-open' });
  say(state, 'mags', ["The case swings open. The great wheel is jammed with something…", "…a copper ladle. Hessa's ladle."]);
  countAct(state, 'Opened the clock case', 'use');
}

// Pulling the ladle out of the works frees the clock: the ninth bell is coming.
export function afterTaking(state, id, from) {
  if (id === 'ladle' && from === 'clock') startClock(state);
}
