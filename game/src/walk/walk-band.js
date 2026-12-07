// The strip of floor every scene shares: Mags walks between these lines and is drawn larger nearer the front.
export const FLOOR = { x0: 70, x1: 954, y0: 448, y1: 490 };

export function clampToFloor(x, y) {
  return {
    x: Math.max(FLOOR.x0, Math.min(FLOOR.x1, x)),
    y: Math.max(FLOOR.y0, Math.min(FLOOR.y1, y)),
  };
}

export function depthScale(y) {
  const t = (y - FLOOR.y0) / (FLOOR.y1 - FLOOR.y0);
  return 0.9 + 0.12 * Math.max(0, Math.min(1, t));
}
