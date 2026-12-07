import { W, H } from '../core/layout.js';
import { backdropFor } from '../paint/backdrop-cache.js';
import { drawMags } from '../actors/mags-the-magpie.js';
import { font, SERIF } from './text-kit.js';
import { fillRound, vgrad } from '../paint/brush-kit.js';

// The title: the quay at dusk, Mags in silhouette, the rule in one line and how to play.
export function drawTitleCard(g, state, t) {
  g.drawImage(backdropFor('quay', state.seed), 0, 0);
  g.fillStyle = vgrad(g, 0, H, ['rgba(14,8,22,0.85)', 'rgba(14,8,22,0.35)', 'rgba(14,8,22,0.9)']);
  g.fillRect(0, 0, W, H);
  drawMags(g, 900, 560, 2.0, -1, 0, t, false);
  g.textAlign = 'left';
  g.font = font(80, 'bold', SERIF);
  g.fillStyle = '#f4e6c8';
  g.fillText('MAGPIE LANE', 60, 170);
  g.font = font(28, 'italic', SERIF);
  g.fillStyle = '#ffb88a';
  g.fillText('everything you take, someone misses', 64, 214);
  g.font = font(17, '', SERIF);
  g.fillStyle = '#e8d8c0';
  const pitch = [
    'A courier must catch the last ferry out of Saltmarrow at the ninth bell.',
    'Every object in town belongs to someone. Take it, and a gap opens',
    'that its owner remembers. The ferryman will not carry a gap.',
  ];
  pitch.forEach((l, i) => g.fillText(l, 64, 262 + i * 26));
  g.font = font(14, 'bold');
  g.fillStyle = '#c9a24a';
  g.fillText('6 PLACES  ·  6 TOWNSFOLK WHO REMEMBER  ·  11 THINGS TO TAKE, OR NOT  ·  1 GULL  ·  5 ENDINGS', 64, 368);
  fillRound(g, 64, 400, 230, 48, 24, '#f4d27a');
  g.fillStyle = '#1a1020';
  g.font = font(19, 'bold');
  g.fillText('Click to begin', 104, 431);
  g.font = font(13, 'bold');
  g.fillStyle = 'rgba(244,230,200,0.75)';
  g.fillText('Click: walk, take, talk, use   ·   Right-click: look   ·   Tab: hotspots   ·   L: journal   ·   M: map   ·   H: hint', 64, 488);
}
