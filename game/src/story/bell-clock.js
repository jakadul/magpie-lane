import { toast } from '../ui/toast-queue.js';
import { ringOut } from '../sound/sound-board.js';
import { departAtNinth } from './ferry-departure.js';

// The tower clock has been stuck at eight since Tuesday. Free its works and it runs again:
// from then on every act Mags makes brings the ninth bell, and the last ferry, one step closer.
export const ACTS_AFTER_UNJAM = 8;

export function startClock(state) {
  const c = state.clock;
  if (c.running || c.rung) return;
  c.running = true;
  c.actsLeft = ACTS_AFTER_UNJAM;
  toast(state, `THE CLOCK RUNS AGAIN · NINTH BELL IN ${ACTS_AFTER_UNJAM} ACTS`, 'bell');
}

export function tickBell(state) {
  const c = state.clock;
  if (!c.running || c.rung) return;
  c.actsLeft -= 1;
  if (c.actsLeft <= 0) ringNinth(state);
}

export function ringNinth(state) {
  const c = state.clock;
  if (c.rung) return;
  c.rung = true;
  c.bell = 9;
  c.actsLeft = 0;
  ringOut(9);
  toast(state, 'BONG · THE NINTH BELL', 'bell');
  departAtNinth(state);
}

export function clockWords(state) {
  const c = state.clock;
  if (c.rung) return 'NINTH BELL';
  if (!c.running) return 'STUCK AT 8';
  return `9TH IN ${c.actsLeft} ACTS`;
}
