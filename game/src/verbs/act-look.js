import { say } from '../dialogue/dialogue-runner.js';
import { noteReading } from '../state/re-reads.js';

// Look never costs an act: Mags says what she sees, in her own words. Places change as the evening does,
// so a second look at the same thing can tell you something new; that counts as a re-read.
export function lookAt(state, hs) {
  const text = hs.look || 'Nothing much to see.';
  noteReading(state, hs.id, text);
  say(state, 'mags', text);
}
