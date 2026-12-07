import { vgrad, oval } from './brush-kit.js';
import { lightPool } from './light-pool.js';

// A dusk sky over the harbour: indigo overhead, rose then amber at the horizon, with long low clouds.
export function duskSky(g, x, y, w, h, rng) {
  g.fillStyle = vgrad(g, y, y + h, ['#1b1636', '#3d2752', '#8a3f62', '#d9775a', '#f3b061']);
  g.fillRect(x, y, w, h);
  lightPool(g, x + w * 0.74, y + h, h * 0.9, '#ffb060', 0.55);
  for (let i = 0; i < 9; i++) {
    const cy = y + h * (0.25 + rng() * 0.6);
    const cx = x + rng() * w;
    const tint = cy > y + h * 0.6 ? 'rgba(255,170,120,0.28)' : 'rgba(120,80,140,0.35)';
    oval(g, cx, cy, 70 + rng() * 120, 5 + rng() * 6, tint);
  }
  for (let i = 0; i < 26; i++) {
    const sx = x + rng() * w;
    const sy = y + rng() * h * 0.35;
    oval(g, sx, sy, 1.1, 1.1, 'rgba(255,240,220,0.7)');
  }
}
