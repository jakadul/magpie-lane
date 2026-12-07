import { groundShadow, limb, body, rimLight, eyeDot } from './figure-kit.js';
import { oval, poly, fillRound, line } from '../paint/brush-kit.js';

// Bram: barrel-chested in a navy greatcoat with brass buttons, peaked cap, walrus moustache,
// and a brass spyglass tucked under one arm like a sergeant's stick.
export function drawBram(g, x, y, s, face, t, lightSide = 1) {
  g.save();
  g.translate(x, y);
  groundShadow(g, 0, 0, 42 * s);
  g.scale(s * face, s);
  const rock = Math.sin(t * 1.6) * 1.5;
  limb(g, -12, -70, -14, -4, 13, '#22263a');
  limb(g, 12, -70, 14, -4, 13, '#22263a');
  oval(g, -14, -3, 12, 5, '#1a1210');
  oval(g, 16, -3, 12, 5, '#1a1210');
  const coat = [-34, -150, 34, -150, 40, -46, -40, -46];
  body(g, coat, '#2a3a62');
  rimLight(g, coat, lightSide * face, 'rgba(255,200,140,0.55)');
  line(g, 0, -148, 0, -50, 2, 'rgba(10,14,30,0.6)');
  for (let k = 0; k < 4; k++) oval(g, 10, -136 + k * 22, 3.5, 3.5, '#e0bc5a');
  limb(g, -30, -144, -44, -94, 12, '#2a3a62');
  limb(g, -44, -94, -30, -78 + rock, 11, '#e0b090');
  limb(g, 30, -144, 38, -100, 12, '#2a3a62');
  line(g, 20, -92, 62, -120, 8, '#c9a24a');
  line(g, 52, -114, 62, -120, 10, '#a8822a');
  oval(g, 2, -170, 21, 21, '#e0b090');
  poly(g, [-14, -164, 22, -164, 30, -156, 6, -150, -18, -156], '#d8d0c4');
  oval(g, 18, -170, 4, 3, 'rgba(210,100,90,0.6)');
  eyeDot(g, 12, -176);
  fillRound(g, -22, -200, 46, 18, 6, '#1e2440');
  poly(g, [-4, -184, 36, -184, 30, -176, -4, -178], '#14182c');
  oval(g, 4, -192, 5, 4, '#e0bc5a');
  g.restore();
}
