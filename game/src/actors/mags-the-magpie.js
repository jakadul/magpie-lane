import { groundShadow, limb, body, rimLight, eyeDot } from './figure-kit.js';
import { oval, poly, fillRound } from '../paint/brush-kit.js';

// Mags, the courier: black tailcoat with a magpie's white breast and a long teal-sheened tail,
// a beaked hood and a satchel. Feet at (x, y); face = 1 looks right, -1 left.
export function drawMags(g, x, y, s, face, phase, t, walking, lightSide = 1) {
  g.save();
  g.translate(x, y);
  groundShadow(g, 0, 0, 30 * s);
  g.scale(s * face, s);
  const sw = walking ? Math.sin(phase) * 12 : 0;
  const bob = walking ? Math.abs(Math.sin(phase)) * 3 : Math.sin(t * 2) * 1;
  g.translate(0, -bob);
  // the magpie tail: a long wedge of black coat-tail feathers with a teal sheen, fanned behind
  body(g, [-14, -76, -52, -40, -62, -30, -58, -22, -44, -30, -36, -26, -8, -52], '#100e16');
  body(g, [-22, -60, -50, -38, -54, -32, -40, -36, -20, -50], '#2b8a9a');
  body(g, [-30, -48, -56, -28, -50, -26, -28, -42], '#1e5f6e');
  limb(g, -5, -54, -5 + sw, -4, 8, '#1a1622');
  limb(g, 6, -54, 6 - sw, -4, 8, '#231c2e');
  oval(g, -5 + sw + 3, -3, 8, 4, '#2a1a14');
  oval(g, 6 - sw + 3, -3, 8, 4, '#2a1a14');
  const coat = [-18, -114, 16, -114, 22, -50, -22, -48];
  body(g, coat, '#17141e');
  rimLight(g, coat, lightSide * face);
  oval(g, 7, -86, 10, 21, '#f2ede2');
  limb(g, 12, -112, -14, -64, 3, '#7a4a2a');
  fillRound(g, -26, -72, 20, 17, 4, '#8a5530');
  limb(g, 10, -106, 16 - sw * 0.5, -68, 7, '#17141e');
  oval(g, 16 - sw * 0.5, -66, 4.5, 4.5, '#e8c4a0');
  oval(g, 2, -128, 15, 15, '#ecc8a4');
  poly(g, [-16, -126, -14, -142, 2, -148, 16, -138, 32, -131, 14, -129, 6, -134, -8, -122], '#0e0c12');
  poly(g, [-8, -140, 6, -146, 0, -137], '#f2ede2');
  eyeDot(g, 9, -126);
  oval(g, 11, -119, 3.5, 2, 'rgba(230,120,110,0.6)');
  g.restore();
}
