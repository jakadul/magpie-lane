// Darkened corners frame each scene like an oil painting.
export function vignette(g, rect, strength = 0.5) {
  const cx = rect.x + rect.w / 2;
  const cy = rect.y + rect.h / 2;
  const gr = g.createRadialGradient(cx, cy, rect.h * 0.45, cx, cy, rect.w * 0.68);
  gr.addColorStop(0, 'rgba(10,6,18,0)');
  gr.addColorStop(1, `rgba(10,6,18,${strength})`);
  g.fillStyle = gr;
  g.fillRect(rect.x, rect.y, rect.w, rect.h);
}
