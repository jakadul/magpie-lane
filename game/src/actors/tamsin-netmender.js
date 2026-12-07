import { groundShadow, limb, body, rimLight, eyeDot } from './figure-kit.js';
import { oval, poly, line } from '../paint/brush-kit.js';

// Tamsin: long and stooped on a low stool, grey plait over one shoulder, a net across her knees
// and a mending needle that never stops moving.
export function drawTamsin(g, x, y, s, face, t, lightSide = 1) {
  g.save();
  g.translate(x, y);
  groundShadow(g, 0, 0, 40 * s);
  g.scale(s * face, s);
  const stitch = Math.sin(t * 4.2) * 6;
  line(g, -18, -40, -22, -2, 5, '#4a3424');
  line(g, 18, -40, 22, -2, 5, '#4a3424');
  oval(g, 0, -42, 26, 6, '#6a4a30');
  limb(g, -8, -50, 24, -50, 11, '#4a4458');
  limb(g, 24, -50, 26, -6, 10, '#4a4458');
  oval(g, 30, -4, 9, 4, '#2a1a14');
  const coat = [-22, -128, 16, -128, 22, -48, -26, -48];
  body(g, coat, '#5c4a7a');
  rimLight(g, coat, lightSide * face, 'rgba(255,190,140,0.55)');
  poly(g, [-26, -52, 40, -52, 54, -30, -30, -28], 'rgba(190,170,130,0.85)');
  for (let k = 0; k < 6; k++) line(g, -24 + k * 13, -52, -18 + k * 13, -30, 1, 'rgba(90,70,50,0.7)');
  limb(g, 12, -120, 34 + stitch * 0.3, -70, 9, '#5c4a7a');
  limb(g, 34 + stitch * 0.3, -70, 40 + stitch, -54, 8, '#d8b090');
  line(g, 40 + stitch, -54, 48 + stitch, -66, 2, '#c8ccd8');
  limb(g, -14, -120, 0, -76, 9, '#5c4a7a');
  limb(g, 0, -76, 16, -58, 8, '#d8b090');
  oval(g, 0, -146, 17, 18, '#d8b090');
  poly(g, [-18, -150, -16, -166, 8, -170, 20, -158, 18, -148, -2, -160], '#a8a4b4');
  line(g, -14, -146, -24, -96, 7, '#a8a4b4');
  oval(g, -24, -92, 5, 6, '#7a5a9a');
  eyeDot(g, 10, -146);
  line(g, 4, -136, 12, -137, 1.5, 'rgba(90,50,40,0.7)');
  g.restore();
}
