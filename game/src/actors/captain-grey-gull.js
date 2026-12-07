import { oval, poly, line } from '../paint/brush-kit.js';
import { drawItemIcon } from '../items/item-icons.js';

// Captain Grey: the loft gull on his nest of stolen shine. He bobs, he glares, he guards.
export const NEST = { x: 820, y: 152 };

export function drawNest(g, state, t) {
  const { x, y } = NEST;
  oval(g, x, y + 8, 64, 16, '#5a4430');
  for (let k = 0; k < 14; k++) {
    const a = (k / 14) * Math.PI;
    line(g, x - 62 + k * 9, y + 4 + Math.sin(a) * 6, x - 50 + k * 9, y + 16 - Math.sin(a) * 4, 2, k % 2 ? '#7a5a3a' : '#3a2a1a');
  }
  const hoard = [];
  if (state.items.seal.where === 'nest') hoard.push('seal');
  for (const id of Object.keys(state.items)) if (state.items[id].where === 'gull') hoard.push(id);
  hoard.forEach((id, i) => {
    const hx = x - 40 + i * 26;
    drawItemIcon(g, id, hx - 12, y - 14, 24, 24);
    const tw = 0.5 + 0.5 * Math.sin(t * 3 + i * 2);
    oval(g, hx + 6, y - 10, 3 * tw + 1, 3 * tw + 1, `rgba(255,250,220,${0.5 * tw + 0.3})`);
  });
  drawGull(g, x + 28, y - 6, t);
}

export function drawGull(g, x, y, t) {
  const bob = Math.sin(t * 2.2) * 2;
  const look = Math.sin(t * 0.7) > 0 ? 1 : -1;
  g.save();
  g.translate(x, y + bob);
  oval(g, 0, 0, 26, 15, '#e8e8ee');
  poly(g, [-22, -6, 18, -10, 30, 4, -18, 10], '#8a8c9a');
  line(g, -18, -2, 14, -6, 2, 'rgba(60,60,70,0.5)');
  poly(g, [-26, -2, -40, -8, -38, 4], '#2a2a32');
  oval(g, 14 * look, -18, 11, 10, '#f0f0f4');
  oval(g, 18 * look, -20, 2.4, 2.4, '#1a1020');
  line(g, 17 * look, -24, 23 * look, -22, 1.5, '#1a1020');
  poly(g, [22 * look, -17, 36 * look, -15, 22 * look, -12], '#e8b030');
  oval(g, 32 * look, -14, 2, 1.6, '#c0302a');
  line(g, -6, 13, -8, 22, 2, '#d8a040');
  line(g, 6, 13, 8, 22, 2, '#d8a040');
  g.restore();
}
