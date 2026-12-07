import { oval, line, poly } from '../paint/brush-kit.js';

// Shared pieces for the painted figures: a ground shadow, rounded limbs, and a warm rim of light
// on the side that faces the scene's lamp, so each person reads by silhouette.
export function groundShadow(g, x, y, w) {
  oval(g, x, y, w, w * 0.2, 'rgba(10,6,20,0.38)');
}

export function limb(g, x1, y1, x2, y2, w, color) {
  line(g, x1, y1, x2, y2, w, color);
}

export function body(g, pts, fill) {
  poly(g, pts, fill);
}

function trace(g, pts) {
  g.beginPath();
  g.moveTo(pts[0], pts[1]);
  for (let i = 2; i < pts.length; i += 2) g.lineTo(pts[i], pts[i + 1]);
  g.closePath();
}

// Clip to the shape, then stroke the same outline shifted away from the light: only the lit edge stays inside.
export function rimLight(g, pts, side, color = 'rgba(255,205,140,0.55)') {
  g.save();
  trace(g, pts);
  g.clip();
  g.translate(-side * 4, 0);
  trace(g, pts);
  g.lineWidth = 6;
  g.strokeStyle = color;
  g.stroke();
  g.restore();
}

export function eyeDot(g, x, y, r = 2) {
  oval(g, x, y, r, r * 1.1, '#1a1020');
}
