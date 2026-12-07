import { line, oval, fillRound, poly } from './brush-kit.js';
import { rimEdge } from './sunset-rim.js';

// Small signs of a living harbour: gulls riding the evening air, a far sail, a bollard with its mooring rope.
export function gulls(g, rng, n = 4, box = { x: 120, y: 70, w: 520, h: 110 }) {
  for (let i = 0; i < n; i++) {
    const x = box.x + rng() * box.w;
    const y = box.y + rng() * box.h;
    const s = 5 + rng() * 6;
    g.beginPath();
    g.moveTo(x - s, y - s * 0.3);
    g.quadraticCurveTo(x - s * 0.5, y - s * 0.7, x, y);
    g.quadraticCurveTo(x + s * 0.5, y - s * 0.7, x + s, y - s * 0.3);
    g.lineWidth = 1.8;
    g.strokeStyle = 'rgba(30,20,40,0.75)';
    g.stroke();
  }
}

export function farSail(g, x, y) {
  poly(g, [x, y, x + 22, y, x + 18, y + 5, x + 4, y + 5], '#3a2444');
  poly(g, [x + 10, y - 22, x + 10, y - 1, x + 22, y - 1], '#5a3a5a');
  rimEdge(g, x + 10, y - 22, x + 22, y - 1, 1, 0.5);
  oval(g, x + 11, y + 8, 14, 1.2, 'rgba(255,190,140,0.35)');
}

export function bollard(g, x, y, toX, toY) {
  oval(g, x, y + 2, 16, 5, 'rgba(10,6,20,0.45)');
  fillRound(g, x - 11, y - 28, 22, 30, 6, '#2c2630');
  oval(g, x, y - 28, 14, 5, '#3c3440');
  rimEdge(g, x + 10, y - 26, x + 10, y - 2, 2, 0.5);
  g.beginPath();
  g.moveTo(x + 4, y - 18);
  g.quadraticCurveTo((x + toX) / 2, Math.max(y, toY) + 12, toX, toY);
  g.lineWidth = 3;
  g.strokeStyle = '#8a7258';
  g.stroke();
  for (let k = 0; k < 3; k++) line(g, x - 11, y - 20 + k * 4, x + 11, y - 18 + k * 4, 2, 'rgba(160,130,100,0.8)');
}
