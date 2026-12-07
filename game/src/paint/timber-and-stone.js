import { vgrad, line, fillRound } from './brush-kit.js';

// Interior surfaces: plank walls, stone courses and floorboards in perspective.
export function plankWall(g, x, y, w, h, rng, top, bottom) {
  g.fillStyle = vgrad(g, y, y + h, [top, bottom]);
  g.fillRect(x, y, w, h);
  let px = x;
  while (px < x + w) {
    const pw = 34 + rng() * 22;
    line(g, px, y, px, y + h, 2, 'rgba(20,10,8,0.35)');
    g.fillStyle = `rgba(255,220,170,${0.02 + rng() * 0.05})`;
    g.fillRect(px + 2, y, pw - 4, h);
    px += pw;
  }
}

export function stoneCourses(g, x, y, w, h, rng, base) {
  g.fillStyle = base;
  g.fillRect(x, y, w, h);
  const rowH = 30;
  for (let r = 0; r * rowH < h; r++) {
    let bx = x - (r % 2) * 30;
    while (bx < x + w) {
      const bw = 52 + rng() * 34;
      const shade = 0.05 + rng() * 0.12;
      fillRound(g, bx + 2, y + r * rowH + 2, bw - 4, rowH - 4, 6, `rgba(${rng() < 0.5 ? '255,230,200' : '10,10,30'},${shade})`);
      bx += bw;
    }
  }
}

export function floorboards(g, x, y, w, h, vanishX, top, bottom) {
  g.fillStyle = vgrad(g, y, y + h, [top, bottom]);
  g.fillRect(x, y, w, h);
  for (let i = -12; i <= 12; i++) {
    const bx = vanishX + i * 90;
    line(g, vanishX + i * 34, y, bx, y + h, 2, 'rgba(15,8,5,0.35)');
  }
  for (let j = 1; j < 4; j++) line(g, x, y + (h * j * j) / 16, x + w, y + (h * j * j) / 16, 1, 'rgba(15,8,5,0.25)');
}
