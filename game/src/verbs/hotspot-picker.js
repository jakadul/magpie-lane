import { hotspotsFor } from '../scenes/scene-hotspots.js';

// The topmost hotspot under the pointer (later entries are drawn in front, so they win).
export function pickHotspot(state, x, y) {
  const list = hotspotsFor(state);
  for (let i = list.length - 1; i >= 0; i--) {
    const r = list[i].rect;
    if (x >= r[0] && y >= r[1] && x < r[0] + r[2] && y < r[1] + r[3]) return list[i];
  }
  return null;
}
