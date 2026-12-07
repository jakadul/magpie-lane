// The painted look: thousands of short strokes, each in the colour already under it, nudged lighter or darker.
// Edges soften, flat fills get a hand-made grain, and the scene reads as a painting rather than vector art.
export function brushPass(g, rect, rng, { count = 5200, len = 9, width = 3, alpha = 0.32, angle = 0.15 } = {}) {
  const img = g.getImageData(rect.x, rect.y, rect.w, rect.h).data;
  g.save();
  g.lineCap = 'round';
  for (let i = 0; i < count; i++) {
    const px = Math.floor(rng() * rect.w);
    const py = Math.floor(rng() * rect.h);
    const k = (py * rect.w + px) * 4;
    const j = (rng() - 0.5) * 34;
    const r = clamp(img[k] + j);
    const gg = clamp(img[k + 1] + j);
    const b = clamp(img[k + 2] + j * 1.2);
    const a = angle + (rng() - 0.5) * 0.9;
    const l = len * (0.5 + rng());
    const x = rect.x + px;
    const y = rect.y + py;
    g.strokeStyle = `rgba(${r},${gg},${b},${alpha})`;
    g.lineWidth = width * (0.6 + rng() * 0.8);
    g.beginPath();
    g.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l);
    g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
    g.stroke();
  }
  g.restore();
}

function clamp(v) {
  return Math.max(0, Math.min(255, Math.round(v)));
}
