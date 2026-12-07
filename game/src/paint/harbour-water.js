import { vgrad, oval } from './brush-kit.js';

// Still harbour water: the sunset doubled in long broken ripples.
export function harbourWater(g, x, y, w, h, rng, glowX) {
  g.fillStyle = vgrad(g, y, y + h, ['#7a4560', '#3c2c4c', '#1d1a30']);
  g.fillRect(x, y, w, h);
  for (let i = 0; i < 140; i++) {
    const ry = y + rng() * h;
    const near = (ry - y) / h;
    const rx = glowX + (rng() - 0.5) * (60 + near * 260);
    oval(g, rx, ry, 8 + rng() * 26 * (0.4 + near), 1 + near * 1.5, `rgba(255,${170 + Math.floor(rng() * 50)},110,${0.5 - near * 0.3})`);
  }
  for (let i = 0; i < 90; i++) {
    oval(g, x + rng() * w, y + rng() * h, 10 + rng() * 30, 1, 'rgba(200,170,220,0.12)');
  }
}
