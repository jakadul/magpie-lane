import { groundShadow, limb, body, rimLight, eyeDot } from './figure-kit.js';
import { oval, poly } from '../paint/brush-kit.js';

// Pim: small, sitting hunched on the bottom stair under a flat cap too big for him, red scarf, swinging feet.
export function drawPim(g, x, y, s, face, t, lightSide = 1) {
  g.save();
  g.translate(x, y);
  groundShadow(g, 0, 0, 28 * s);
  g.scale(s * face, s);
  const kick = Math.sin(t * 3) * 4;
  limb(g, -6, -36, 16, -34, 8, '#3a3a4a');
  limb(g, 16, -34, 18 + kick, -2, 7, '#3a3a4a');
  limb(g, -2, -36, 20, -36, 8, '#44445a');
  limb(g, 20, -36, 24 - kick, -2, 7, '#44445a');
  oval(g, 20 + kick, -2, 7, 3.5, '#2a1a14');
  oval(g, 26 - kick, -2, 7, 3.5, '#2a1a14');
  const jacket = [-14, -74, 12, -74, 14, -34, -16, -34];
  body(g, jacket, '#3c5a8a');
  rimLight(g, jacket, lightSide * face);
  poly(g, [-12, -76, 14, -76, 12, -68, -10, -68], '#c0302a');
  poly(g, [-4, -70, 2, -70, -2, -50], '#c0302a');
  limb(g, 8, -70, 24, -46, 6, '#3c5a8a');
  oval(g, 24, -44, 4, 4, '#e8c4a0');
  oval(g, 2, -88, 13, 13, '#e8c4a0');
  oval(g, 4, -98, 17, 6, '#4a3b2e');
  poly(g, [-12, -98, 18, -100, 30, -94, 2, -93], '#3a2e22');
  eyeDot(g, 8, -87);
  g.restore();
}
