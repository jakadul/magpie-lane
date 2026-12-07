import { poly, fillRound } from './brush-kit.js';

// Saltmarrow's crooked houses climbing the hill, gables and chimneys, windows lit for supper.
export function townHill(g, x0, x1, baseY, rng, { tone = '#2a2036', roofTone = '#1e1828', window = '#ffc66a' } = {}) {
  let x = x0;
  while (x < x1) {
    const w = 50 + rng() * 46;
    const h = 70 + rng() * 90;
    const top = baseY - h - (x1 - x) * 0.12;
    poly(g, [x, baseY, x, top, x + w / 2, top - 26 - rng() * 14, x + w, top, x + w, baseY], tone);
    poly(g, [x - 4, top + 2, x + w / 2, top - 28 - rng() * 10, x + w + 4, top + 2], roofTone);
    if (rng() < 0.6) fillRound(g, x + w * 0.7, top - 34, 9, 22, 2, roofTone);
    const rows = Math.floor(h / 36);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < 2; c++) {
        if (rng() < 0.45) continue;
        const wx = x + 10 + c * (w / 2);
        const wy = top + 14 + r * 34;
        fillRound(g, wx, wy, 11, 15, 2, rng() < 0.7 ? window : '#3c3350');
      }
    }
    x += w - 4;
  }
}

// A distant island on the horizon with its lighthouse.
export function farIsland(g, x, y, w, rng) {
  const pts = [x, y];
  for (let i = 0; i <= 10; i++) pts.push(x + (w * i) / 10, y - 8 - Math.sin(i * 0.7) * 10 - rng() * 6);
  pts.push(x + w, y);
  poly(g, pts, '#4a3050');
  poly(g, [x + w * 0.72, y - 18, x + w * 0.72 + 4, y - 44, x + w * 0.72 + 9, y - 44, x + w * 0.72 + 12, y - 18], '#5b3c5c');
}
