import { line } from './brush-kit.js';
import { lightPool } from './light-pool.js';

// The low sun sits to the east of the quay, so every edge that faces it catches a thin warm rim.
export const SUN_X = 758;

export function rimEdge(g, x1, y1, x2, y2, w = 3, alpha = 0.55) {
  line(g, x1, y1, x2, y2, w, `rgba(255,168,110,${alpha})`);
}

// A lit window: warm pane, dark cross bar, sill, and a small halo bleeding onto the wall.
export function litWindow(g, x, y, w, h, lit = true) {
  g.fillStyle = lit ? '#ffc66a' : '#3c3350';
  g.fillRect(x, y, w, h);
  if (lit) {
    g.fillStyle = 'rgba(255,240,200,0.55)';
    g.fillRect(x + 1, y + 1, w / 2 - 1, h / 2 - 1);
  }
  line(g, x + w / 2, y, x + w / 2, y + h, 1.5, 'rgba(30,18,30,0.8)');
  line(g, x, y + h / 2, x + w, y + h / 2, 1.5, 'rgba(30,18,30,0.8)');
  line(g, x - 2, y + h + 1, x + w + 2, y + h + 1, 2, 'rgba(255,190,140,0.35)');
  if (lit) lightPool(g, x + w / 2, y + h / 2, w * 1.8, '#ffb050', 0.22);
}

// Shade a wall darker on the side away from the sun, lighter on the side facing it.
export function sunSideWash(g, x, y, w, h) {
  const towards = x + w / 2 < SUN_X;
  const gr = g.createLinearGradient(x, 0, x + w, 0);
  gr.addColorStop(0, towards ? 'rgba(10,6,20,0.25)' : 'rgba(255,150,110,0.12)');
  gr.addColorStop(1, towards ? 'rgba(255,150,110,0.14)' : 'rgba(10,6,20,0.25)');
  g.fillStyle = gr;
  g.fillRect(x, y, w, h);
}
