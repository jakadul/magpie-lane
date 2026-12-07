import { groundShadow, limb, body, rimLight, eyeDot } from './figure-kit.js';
import { oval, poly, line } from '../paint/brush-kit.js';

// Odo: a barrel of a man in a yellow oilskin and a wide sou'wester, grey beard, pipe glowing.
export function drawOdo(g, x, y, s, face, t, lightSide = 1) {
  g.save();
  g.translate(x, y);
  groundShadow(g, 0, 0, 46 * s);
  g.scale(s * face, s);
  const breath = Math.sin(t * 1.6) * 1.2;
  limb(g, -14, -40, -16, -6, 14, '#3a2a20');
  limb(g, 14, -40, 16, -6, 14, '#3a2a20');
  oval(g, -16, -4, 14, 6, '#1e1410');
  oval(g, 18, -4, 14, 6, '#1e1410');
  const coat = [-36, -132 - breath, 36, -132 - breath, 46, -32, -46, -32];
  body(g, coat, '#d9a52c');
  rimLight(g, coat, lightSide * face, 'rgba(255,240,190,0.6)');
  line(g, -10, -120, -16, -36, 2, 'rgba(120,80,10,0.5)');
  line(g, 16, -118, 22, -36, 2, 'rgba(120,80,10,0.5)');
  limb(g, -34, -124, -44, -70, 13, '#c8941e');
  limb(g, 34, -124, 40, -74, 13, '#c8941e');
  oval(g, -44, -66, 7, 7, '#d49a7a');
  oval(g, 40, -70, 7, 7, '#d49a7a');
  oval(g, 2, -150, 19, 19, '#d49a7a');
  poly(g, [-16, -146, 20, -146, 16, -118, 2, -108, -12, -118], '#cfcac2');
  oval(g, 2, -164, 36, 8, '#b8861e');
  poly(g, [-20, -166, -14, -186, 18, -186, 24, -166], '#c8941e');
  eyeDot(g, 10, -154);
  line(g, 14, -134, 30, -130, 3, '#4a2a1a');
  oval(g, 31, -132, 4, 3, `rgba(255,${140 + Math.floor(Math.sin(t * 3) * 40)},60,0.9)`);
  g.restore();
}
