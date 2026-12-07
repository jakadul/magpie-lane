import { say } from '../dialogue/dialogue-runner.js';
import { objectiveLine } from './objective-line.js';

// A hint is Mags thinking out loud, read from the state of the town. It costs nothing but pride: it is counted.
export function askHint(state) {
  state.hints = (state.hints || 0) + 1;
  say(state, 'mags', objectiveLine(state));
}
