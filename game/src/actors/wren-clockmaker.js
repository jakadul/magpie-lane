import { groundShadow, limb, body, rimLight, eyeDot } from './figure-kit.js';
import { oval, poly, line } from '../paint/brush-kit.js';

// Wren: tall, thin, stooped from forty years at the bench; grey bun with a pencil through it.
// Squints until her spectacles come home, then wears them.
export function drawWren(g, x, y, s, face, t, wearsSpecs, lightSide = 1) {
  g.save();
  g.translate(x, y);
  groundShadow(g, 0, 0, 34 * s);
  g.scale(s * face, s);
  const sway = Math.sin(t * 1.3) * 1.5;
  const dress = [-14, -122, 14, -122, 30, -2, -30, -2];
  body(g, dress, '#2f4a3a');
  rimLight(g, dress, lightSide * face);
  body(g, [-4, -110, 16, -110, 22, -8, 0, -8], '#cdbb98');
  limb(g, 10, -116, 30 + sway, -80, 6, '#2f4a3a');
  limb(g, 30 + sway, -80, 40 + sway, -96, 5, '#2f4a3a');
  oval(g, 41 + sway, -98, 4, 4, '#e2c0a0');
  line(g, 42 + sway, -100, 50 + sway, -110, 2, '#9a9aa8');
  oval(g, 12, -140, 14, 15, '#e2c0a0');
  oval(g, -2, -152, 11, 10, '#b9b2a8');
  line(g, -14, -162, 8, -146, 2, '#c8a040');
  poly(g, [-2, -150, 26, -152, 22, -140, 4, -142], '#b9b2a8');
  if (wearsSpecs) {
    g.lineWidth = 2;
    g.strokeStyle = '#d9b24a';
    g.beginPath(); g.arc(18, -138, 5, 0, Math.PI * 2); g.stroke();
    eyeDot(g, 18, -138, 1.6);
  } else {
    line(g, 14, -138, 22, -138, 2, '#1a1020');
  }
  g.restore();
}
