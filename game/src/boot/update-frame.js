import { stepWalk } from '../walk/walk-tween.js';
import { ageToasts } from '../ui/toast-queue.js';
import { stepDeparture } from '../story/ferry-departure.js';

// Advances the living parts of the evening: the walk, the ribbons, the scene fade and the ferry's departure.
export function updateFrame(state, dt) {
  if (state.frozen) return;
  state.time += dt;
  stepWalk(state, dt);
  ageToasts(state, dt);
  if (state.fade > 0) state.fade = Math.max(0, state.fade - dt);
  stepDeparture(state, dt);
}
