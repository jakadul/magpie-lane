import { clampToFloor } from './walk-band.js';
import { footTick } from '../sound/sound-board.js';

// Mags walks fast (no waiting), arrives, then runs whatever the click asked for.
export const WALK_SPEED = 620;

export function walkTo(state, x, y, then = null) {
  const p = state.player;
  const t = clampToFloor(x, y);
  p.tx = t.x;
  p.ty = t.y;
  if (Math.abs(t.x - p.x) > 2) p.facing = t.x > p.x ? 1 : -1;
  state.pending = then;
  p.walking = true;
}

export function stepWalk(state, dt) {
  const p = state.player;
  if (!p.walking) return;
  const dx = p.tx - p.x;
  const dy = p.ty - p.y;
  const d = Math.hypot(dx, dy);
  const step = WALK_SPEED * dt;
  if (d <= step) {
    arrive(state);
    return;
  }
  p.x += (dx / d) * step;
  p.y += (dy / d) * step;
  const before = Math.floor(p.phase / Math.PI);
  p.phase += step * 0.06;
  if (Math.floor(p.phase / Math.PI) !== before) footTick();
}

// A double-click skips the walk entirely.
export function snapWalk(state) {
  if (state.player.walking) arrive(state);
}

function arrive(state) {
  const p = state.player;
  p.x = p.tx;
  p.y = p.ty;
  p.walking = false;
  const fn = state.pending;
  state.pending = null;
  if (fn) fn(state);
}
