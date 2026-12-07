import { groundShadow, limb, body, rimLight, eyeDot } from './figure-kit.js';
import { oval, poly } from '../paint/brush-kit.js';

// Hessa: round and solid, red headscarf knotted at the top, white apron, sleeves rolled for work.
export function drawHessa(g, x, y, s, face, t, lightSide = 1) {
  g.save();
  g.translate(x, y);
  groundShadow(g, 0, 0, 44 * s);
  g.scale(s * face, s);
  const stir = Math.sin(t * 2.4) * 5;
  const skirt = [-30, -96, 30, -96, 44, -2, -44, -2];
  body(g, skirt, '#7a2f2f');
  rimLight(g, skirt, lightSide * face, 'rgba(255,170,90,0.6)');
  oval(g, 0, -108, 32, 28, '#8a3a34');
  body(g, [-18, -116, 22, -116, 30, -6, -22, -6], '#efe6d6');
  limb(g, -26, -118, -40, -80, 11, '#8a3a34');
  limb(g, -40, -80, -30 + stir, -66, 10, '#e0a888');
  limb(g, 26, -118, 42, -86, 11, '#8a3a34');
  limb(g, 42, -86, 34, -70, 10, '#e0a888');
  oval(g, 4, -146, 19, 19, '#e0a888');
  poly(g, [-18, -150, -12, -168, 10, -172, 24, -160, 24, -146, 18, -156, -12, -156], '#c0302a');
  oval(g, 2, -170, 7, 5, '#c0302a');
  eyeDot(g, 13, -146);
  oval(g, 16, -138, 4, 2.5, 'rgba(220,90,80,0.6)');
  g.restore();
}
