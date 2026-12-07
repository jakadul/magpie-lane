import { HUD } from '../core/layout.js';
import { openGaps } from '../memory/gap-ledger.js';
import { clockWords } from '../story/bell-clock.js';
import { sceneOf } from '../scenes/scene-registry.js';
import { font, SERIF } from './text-kit.js';
import { fillRound, vgrad } from '../paint/brush-kit.js';

// The top strip: the game's name and its one rule, the place, and the only two numbers that matter:
// the tower bell and the gaps open in town.
export function drawTopHud(g, state) {
  g.fillStyle = vgrad(g, 0, HUD.h, ['#241a30', '#17111f']);
  g.fillRect(HUD.x, HUD.y, HUD.w, HUD.h);
  g.fillStyle = '#c9a24a';
  g.fillRect(0, HUD.h - 2, HUD.w, 2);
  g.textAlign = 'left';
  g.font = font(20, 'bold', SERIF);
  g.fillStyle = '#f4e6c8';
  g.fillText('MAGPIE LANE', 14, 27);
  const after = 14 + g.measureText('MAGPIE LANE').width + 14;
  g.font = font(15, 'italic', SERIF);
  g.fillStyle = '#ffb88a';
  g.fillText('Everything you take, someone misses.', after, 27);
  const place = after + g.measureText('Everything you take, someone misses.').width + 18;
  g.font = font(14, 'bold');
  g.fillStyle = '#cfc4dc';
  g.fillText(sceneOf(state.scene).title.toUpperCase(), place, 26);
  const gaps = openGaps(state).length;
  pill(g, 704, 'BELL', clockWords(state), state.clock.running && !state.clock.rung ? '#e0b040' : '#8a7aa0');
  pill(g, 880, 'GAPS', String(gaps), gaps ? '#e0603a' : '#3a9a6a');
}

function pill(g, x, label, value, color) {
  g.font = font(14, 'bold');
  const vw = g.measureText(value).width;
  const w = 58 + vw;
  fillRound(g, x, 7, w, 26, 13, 'rgba(255,255,255,0.08)');
  fillRound(g, x, 7, 50, 26, 13, color);
  g.fillStyle = '#1a1020';
  g.textAlign = 'center';
  g.fillText(label, x + 25, 25);
  g.fillStyle = '#f4e6c8';
  g.textAlign = 'left';
  g.fillText(value, x + 56, 25);
}
