import { tickBell } from '../story/bell-clock.js';

// Every deliberate act (take, give, use, lend, board) goes on the evening's timeline.
// Once the tower clock runs again, each act brings the ninth bell one step closer. Walking and talking are free.
export function countAct(state, label, kind) {
  state.acts.push({ label, kind, scene: state.scene });
  tickBell(state);
}

export function actsOfKind(state, kind) {
  return state.acts.filter((a) => a.kind === kind);
}
