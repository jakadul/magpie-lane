import { SCENES } from '../scenes/scene-registry.js';
import { folkIn } from '../actors/townsfolk.js';
import { ITEMS } from '../items/item-catalog.js';
import { openGaps } from '../memory/gap-ledger.js';
import { drawPortrait } from '../actors/portrait.js';
import { font, SERIF } from './text-kit.js';
import { fillRound, line, oval, poly, vgrad } from '../paint/brush-kit.js';

// Press M: Saltmarrow on one sheet of paper. Every place, who lives there, how many gaps it holds,
// and where Mags stands. Click a place you have been to and you are there (walking is free; only deeds cost acts).
export const PLACES = {
  tower: { x: 170, y: 150, entry: 880 },
  shop: { x: 250, y: 300, entry: 880 },
  office: { x: 400, y: 430, entry: 880 },
  quay: { x: 560, y: 360, entry: 560 },
  kitchen: { x: 620, y: 230, entry: 880 },
  loft: { x: 660, y: 118, entry: 900 },
};

const ROADS = [['tower', 'shop'], ['shop', 'quay'], ['quay', 'office'], ['quay', 'kitchen'], ['kitchen', 'loft']];

export function mapPlaceAt(state, x, y) {
  for (const [id, p] of Object.entries(PLACES)) {
    if (Math.hypot(x - p.x, y - p.y) < 34 && state.visited.includes(id)) return id;
  }
  return null;
}

export function drawMapScreen(g, state, t) {
  g.fillStyle = 'rgba(14,8,22,0.6)';
  g.fillRect(0, 60, 1024, 440);
  fillRound(g, 24, 68, 976, 426, 10, '#e6d6b0');
  g.save();
  g.beginPath();
  g.rect(24, 68, 976, 426);
  g.clip();
  g.fillStyle = vgrad(g, 68, 494, ['#8fb0b8', '#6a92a0']);
  poly(g, [720, 68, 1000, 68, 1000, 494, 470, 494, 520, 440, 640, 420, 700, 300, 760, 200], g.fillStyle);
  for (let k = 0; k < 18; k++) line(g, 760 + (k % 6) * 40, 120 + Math.floor(k / 6) * 120, 790 + (k % 6) * 40, 120 + Math.floor(k / 6) * 120, 1.5, 'rgba(255,255,255,0.35)');
  oval(g, 900, 190, 60, 30, '#b8a878');
  g.fillStyle = '#4a3a2a';
  g.font = font(14, 'italic', SERIF);
  g.textAlign = 'center';
  g.fillText('Farrow Isle', 900, 234);
  g.setLineDash([6, 6]);
  line(g, 600, 380, 860, 200, 2, '#b8402e');
  g.setLineDash([]);
  g.restore();
  for (const [a, b] of ROADS) line(g, PLACES[a].x, PLACES[a].y, PLACES[b].x, PLACES[b].y, 6, 'rgba(120,90,60,0.55)');
  const gaps = openGaps(state);
  for (const [id, p] of Object.entries(PLACES)) {
    const seen = state.visited.includes(id);
    const here = state.scene === id;
    oval(g, p.x, p.y, 30, 30, here ? '#f4d27a' : seen ? '#c9a24a' : 'rgba(120,100,80,0.4)');
    oval(g, p.x, p.y, 24, 24, seen ? '#3a2a22' : 'rgba(80,60,50,0.4)');
    const folk = folkIn(id);
    folk.forEach((who, i) => drawPortrait(g, who, p.x + 42 + i * 30, p.y - 4, 15, state, t));
    const n = gaps.filter((gid) => folk.includes(ITEMS[gid].owner)).length;
    if (n) {
      oval(g, p.x + 22, p.y - 22, 11, 11, '#c84a36');
      g.fillStyle = '#fff';
      g.font = font(12, 'bold');
      g.textAlign = 'center';
      g.fillText(String(n), p.x + 22, p.y - 18);
    }
    g.font = font(14, 'bold', SERIF);
    g.textAlign = 'center';
    g.fillStyle = seen ? '#2a1a12' : 'rgba(60,40,30,0.5)';
    g.fillText(SCENES[id].title, p.x, p.y + 48);
    if (!seen) {
      g.font = font(11, 'italic');
      g.fillText('not visited yet', p.x, p.y + 63);
    }
    if (here) {
      g.font = font(18, 'bold');
      g.fillStyle = '#f4e6c8';
      g.fillText('★', p.x, p.y + 6);
    }
  }
  g.textAlign = 'left';
  g.font = font(20, 'bold', SERIF);
  g.fillStyle = '#2a1a12';
  g.fillText('SALTMARROW', 44, 100);
  g.font = font(13, 'italic', SERIF);
  g.fillText('Red: gaps someone feels. Click a place you know to go there. M or Esc to close.', 44, 120);
}
