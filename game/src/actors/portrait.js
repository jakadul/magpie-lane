import { drawMags } from './mags-the-magpie.js';
import { drawOdo } from './odo-ferryman.js';
import { drawWren } from './wren-clockmaker.js';
import { drawPim } from './pim-bell-boy.js';
import { drawHessa } from './hessa-cook.js';
import { drawTamsin } from './tamsin-netmender.js';
import { drawBram } from './bram-harbourmaster.js';
import { TOWNSFOLK, MAGS } from './townsfolk.js';

// Head-and-shoulders of a speaker in a round frame, drawn from the same figure as in the scene.
const HEAD_Y = { mags: 128, odo: 150, wren: 140, pim: 88, hessa: 146, tamsin: 146, bram: 176 };

export function drawPortrait(g, id, cx, cy, r, state, t) {
  const k = r / 26;
  const color = id === 'mags' ? MAGS.color : TOWNSFOLK[id].color;
  g.save();
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.fillStyle = '#2a2236';
  g.fill();
  g.clip();
  const fy = cy + HEAD_Y[id] * k + r * 0.25;
  if (id === 'mags') drawMags(g, cx, fy, k, 1, 0, t, false);
  if (id === 'odo') drawOdo(g, cx, fy, k, 1, t);
  if (id === 'wren') drawWren(g, cx - 10 * k, fy, k, 1, t, state.items.specs.where === 'owner');
  if (id === 'pim') drawPim(g, cx, fy, k, 1, t);
  if (id === 'hessa') drawHessa(g, cx, fy, k, 1, t);
  if (id === 'tamsin') drawTamsin(g, cx, fy, k, 1, t);
  if (id === 'bram') drawBram(g, cx, fy, k, 1, t);
  g.restore();
  g.lineWidth = 3;
  g.strokeStyle = color;
  g.beginPath();
  g.arc(cx, cy, r, 0, Math.PI * 2);
  g.stroke();
}
