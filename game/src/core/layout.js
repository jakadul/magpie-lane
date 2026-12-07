// Screen regions of the fixed 1024x640 stage. Every coordinate in the game is in these stage pixels.
export const W = 1024;
export const H = 640;
export const HUD = { x: 0, y: 0, w: 1024, h: 40 };
export const SCENE = { x: 0, y: 40, w: 1024, h: 460 };
export const TALK = { x: 0, y: 500, w: 1024, h: 62 };
export const STRIP = { x: 0, y: 562, w: 1024, h: 78 };

export function inRect(r, x, y) {
  return x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h;
}

export function rectOf(a) {
  return { x: a[0], y: a[1], w: a[2], h: a[3] };
}
