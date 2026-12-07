import { TOWNSFOLK, folkIn } from './townsfolk.js';
import { drawMags } from './mags-the-magpie.js';
import { drawOdo } from './odo-ferryman.js';
import { drawWren } from './wren-clockmaker.js';
import { drawPim } from './pim-bell-boy.js';
import { drawHessa } from './hessa-cook.js';
import { drawTamsin } from './tamsin-netmender.js';
import { drawBram } from './bram-harbourmaster.js';
import { depthScale } from '../walk/walk-band.js';
import { sceneOf } from '../scenes/scene-registry.js';
import { drawMemoryMark } from './memory-mark.js';

// Draws everyone in the scene back to front; townsfolk turn to face Mags.
export function drawActors(g, state, t) {
  const scene = sceneOf(state.scene);
  const p = state.player;
  const list = folkIn(state.scene).map((id) => ({ id, y: TOWNSFOLK[id].y }));
  list.push({ id: 'mags', y: p.y });
  list.sort((a, b) => a.y - b.y);
  for (const a of list) {
    if (a.id === 'mags') {
      const side = scene.light.x > p.x ? 1 : -1;
      drawMags(g, p.x, p.y, depthScale(p.y), p.facing, p.phase, t, p.walking, side * p.facing);
      continue;
    }
    drawFolk(g, state, a.id, t, scene.light);
  }
  for (const id of folkIn(state.scene)) drawMemoryMark(g, state, id, t);
}

export function drawFolk(g, state, id, t, light) {
  const f = TOWNSFOLK[id];
  const face = state.player.x >= f.x ? 1 : -1;
  const side = (light.x > f.x ? 1 : -1) * face;
  const s = depthScale(f.y);
  if (id === 'odo') drawOdo(g, f.x, f.y, s, face, t, side);
  if (id === 'wren') drawWren(g, f.x, f.y, s, face, t, state.items.specs.where === 'owner', side);
  if (id === 'pim') drawPim(g, f.x, f.y, s, face, t, side);
  if (id === 'hessa') drawHessa(g, f.x, f.y, s, face, t, side);
  if (id === 'tamsin') drawTamsin(g, f.x, f.y, s, face, t, side);
  if (id === 'bram') drawBram(g, f.x, f.y, s, face, t, side);
}
