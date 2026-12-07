// A soft pool of warm light, added on top of what is painted (the focal point of each scene).
export function lightPool(g, x, y, r, color, alpha = 0.6) {
  g.save();
  g.globalCompositeOperation = 'lighter';
  const gr = g.createRadialGradient(x, y, 0, x, y, r);
  gr.addColorStop(0, withAlpha(color, alpha));
  gr.addColorStop(0.45, withAlpha(color, alpha * 0.35));
  gr.addColorStop(1, withAlpha(color, 0));
  g.fillStyle = gr;
  g.fillRect(x - r, y - r, r * 2, r * 2);
  g.restore();
}

// Darkens everything away from a point, so the eye goes where the light is.
export function shadowAround(g, x, y, r0, r1, rect, alpha = 0.55) {
  g.save();
  const gr = g.createRadialGradient(x, y, r0, x, y, r1);
  gr.addColorStop(0, 'rgba(8,4,18,0)');
  gr.addColorStop(1, `rgba(8,4,18,${alpha})`);
  g.fillStyle = gr;
  g.fillRect(rect.x, rect.y, rect.w, rect.h);
  g.restore();
}

export function withAlpha(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
