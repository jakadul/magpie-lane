import { poly, fillRound, line } from './brush-kit.js';
import { rimEdge, litWindow, sunSideWash } from './sunset-rim.js';

// Saltmarrow's crooked houses climbing the hill, gables and chimneys, windows lit for supper.
// Each gable is washed by the low sun on its east side and rimmed where roof meets sky.
export function townHill(g, x0, x1, baseY, rng, { tone = '#2a2036', roofTone = '#1e1828' } = {}) {
  let x = x0;
  while (x < x1) {
    const w = 50 + rng() * 46;
    const h = 70 + rng() * 90;
    const top = baseY - h - (x1 - x) * 0.12;
    const peak = top - 26 - rng() * 14;
    poly(g, [x, baseY, x, top, x + w / 2, peak, x + w, top, x + w, baseY], tone);
    sunSideWash(g, x, top, w, baseY - top);
    const ridge = top - 28 - rng() * 10;
    poly(g, [x - 4, top + 2, x + w / 2, ridge, x + w + 4, top + 2], roofTone);
    for (let k = 1; k < 4; k++) {
      const ty = ridge + (top - ridge) * (k / 4);
      line(g, x + (w / 2) * (1 - k / 4), ty, x + w - (w / 2) * (1 - k / 4), ty, 1, 'rgba(90,70,110,0.35)');
    }
    rimEdge(g, x + w / 2, ridge, x + w + 4, top + 2, 2.5, 0.5);
    rimEdge(g, x + w, top + 3, x + w, baseY, 2, 0.28);
    if (rng() < 0.6) {
      fillRound(g, x + w * 0.7, top - 34, 9, 22, 2, roofTone);
      rimEdge(g, x + w * 0.7 + 9, top - 34, x + w * 0.7 + 9, top - 14, 1.5, 0.45);
      smokeCurl(g, x + w * 0.7 + 4, top - 38);
    }
    const rows = Math.floor(h / 36);
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < 2; c++) {
        if (rng() < 0.45) continue;
        litWindow(g, x + 10 + c * (w / 2), top + 14 + r * 34, 11, 15, rng() < 0.7);
      }
    }
    if (rng() < 0.5) fillRound(g, x + w / 2 - 8, baseY - 26, 16, 26, 7, '#170f1c');
    x += w - 4;
  }
}

// A thread of chimney smoke drifting west, away from the sea wind.
function smokeCurl(g, x, y) {
  for (let i = 0; i < 5; i++) {
    g.beginPath();
    g.arc(x - i * 7, y - i * 9, 4 + i * 1.5, 0, Math.PI * 2);
    g.fillStyle = `rgba(190,160,190,${0.16 - i * 0.025})`;
    g.fill();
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
