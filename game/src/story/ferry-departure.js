import { decideEnding } from './ending-judge.js';

// At the ninth bell the ferry goes, with Mags aboard or without her. The epilogue follows a breath later.
export const DEPARTURE_PAUSE = 1.4;

export function departAtNinth(state) {
  state.end = decideEnding(state);
  state.endTimer = DEPARTURE_PAUSE;
}

export function stepDeparture(state, dt) {
  if (!state.end || state.mode === 'end') return;
  state.endTimer -= dt;
  if (state.endTimer <= 0) {
    state.mode = 'end';
    state.dialogue = null;
  }
}
