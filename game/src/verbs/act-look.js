import { say } from '../dialogue/dialogue-runner.js';

// Look never costs an act: Mags says what she sees, in her own words.
export function lookAt(state, hs) {
  say(state, 'mags', hs.look || 'Nothing much to see.');
}
