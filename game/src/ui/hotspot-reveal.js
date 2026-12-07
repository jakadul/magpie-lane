import { hotspotsFor } from '../scenes/scene-hotspots.js';
import { verbFor } from '../verbs/smart-verb.js';
import { hasChanged } from '../state/re-reads.js';
import { drawVerbGlyph } from '../verbs/cursor-glyphs.js';
import { font } from './text-kit.js';
import { fillRound } from '../paint/brush-kit.js';

// Hold Tab: every hotspot in the scene shows a marker, its name, and a glyph for what a click does
// (eye: look, claw: take, bubble: talk, cog: use, arrow: go). Scenery you can only look at stays unlabelled
// (a spark marks it once its words have changed), so the scene stays the picture. Labels step aside so none hides another.
const COLORS = { item: '#ffd27a', npc: '#9ad8e8', exit: '#8fe0b0', thing: '#e8dcc8', gap: '#ff9a70' };

export function drawHotspotReveal(g, state, skip = null) {
  const placed = [];
  for (const hs of hotspotsFor(state)) {
    if (hs === skip || (skip && hs.id === skip.id)) continue;
    if (hs.kind === 'gap') continue;
    const [x, y, w, h] = hs.rect;
    const cx = x + w / 2;
    let cy = hs.kind === 'npc' ? y + 10 : y + h / 2;
    if (hs.kind === 'exit') cy = Math.max(y + 30, Math.min(y + h - 30, 330));
    if (lookOnly(hs)) {
      if (hasChanged(state, hs)) drawSpark(g, cx, cy);
      continue;
    }
    const col = COLORS[hs.kind] || '#fff';
    g.beginPath();
    g.arc(cx, cy, 6, 0, Math.PI * 2);
    g.fillStyle = col;
    g.fill();
    g.lineWidth = 2;
    g.strokeStyle = '#1a1020';
    g.stroke();
    g.font = font(13, 'bold');
    const label = hasChanged(state, hs) ? `${hs.label} ✦` : hs.label;
    const tw = g.measureText(label).width + 34;
    let tx = Math.max(6, Math.min(1018 - tw, cx - tw / 2));
    const base = cy - 30;
    let ty = base;
    for (const dy of [0, -22, 22, -44, 44, -66, 66]) {
      ty = base + dy;
      if (!placed.some((r) => overlaps(r, tx, ty, tw, 20))) break;
    }
    placed.push({ x: tx, y: ty, w: tw, h: 20 });
    fillRound(g, tx, ty, tw, 20, 10, 'rgba(22,14,30,0.88)');
    g.strokeStyle = col;
    g.lineWidth = 1.5;
    g.stroke();
    drawVerbGlyph(g, verbFor(state, hs).verb, tx + 13, ty + 10, 0.5);
    g.fillStyle = col;
    g.textAlign = 'left';
    g.fillText(label, tx + 26, ty + 15);
  }
}

function overlaps(r, x, y, w, h) {
  return x < r.x + r.w + 4 && x + w + 4 > r.x && y < r.y + r.h + 2 && y + h + 2 > r.y;
}

function lookOnly(hs) {
  return hs.kind === 'thing' && !hs.operate && !hs.onItem;
}

function drawSpark(g, x, y) {
  g.font = font(14, 'bold');
  g.textAlign = 'center';
  g.lineWidth = 3;
  g.strokeStyle = '#1a1020';
  g.strokeText('✦', x, y);
  g.fillStyle = '#ffe08a';
  g.fillText('✦', x, y);
}
