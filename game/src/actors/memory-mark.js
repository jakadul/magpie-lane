import { TOWNSFOLK, FOLK_HEIGHT } from './townsfolk.js';
import { lastMemory } from '../memory/npc-memory.js';
import { trustOf } from '../memory/trust-from-memory.js';
import { fillRound, poly } from '../paint/brush-kit.js';

// A small mark over each head shows the last thing that person remembers about Mags:
// "!" for a theft they saw, a heart for a kindness, "?" while they make up their minds.
export function drawMemoryMark(g, state, id, t) {
  const e = lastMemory(state, id);
  if (!e) return;
  const f = TOWNSFOLK[id];
  const tall = FOLK_HEIGHT[id] || 198;
  const x = f.x + 8;
  const y = f.y - tall + Math.sin(t * 2.5 + x) * 2;
  const bad = ['saw-take', 'noticed', 'told-on', 'saw-other-take', 'refused', 'refused-post', 'blamed', 'fed-gull'].includes(e.type);
  const good = ['returned', 'paid-back', 'kept-secret', 'gave', 'settled', 'lent', 'lit-lantern', 'boarded', 'traded-own', 'sealed', 'told-truth'].includes(e.type) || trustOf(state, id) >= 3;
  const glyph = bad ? '!' : good ? '♥' : '?';
  const col = bad ? '#c84a36' : good ? '#3a8a6a' : '#5a5470';
  fillRound(g, x - 13, y - 26, 26, 24, 10, '#f4ead6');
  poly(g, [x - 5, y - 3, x + 3, y - 3, x - 4, y + 6], '#f4ead6');
  g.fillStyle = col;
  g.font = 'bold 17px Georgia, serif';
  g.textAlign = 'center';
  g.fillText(glyph, x, y - 8);
}
