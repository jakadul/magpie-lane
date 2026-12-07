import { hotspotsFor } from '../scenes/scene-hotspots.js';
import { font } from './text-kit.js';
import { fillRound } from '../paint/brush-kit.js';

// Hold Tab: every usable thing in the scene shows a marker and its name. No pixel hunting.
const COLORS = { item: '#ffd27a', npc: '#9ad8e8', exit: '#8fe0b0', thing: '#e8dcc8', gap: '#ff9a70' };

export function drawHotspotReveal(g, state, skip = null) {
  for (const hs of hotspotsFor(state)) {
    if (hs === skip || (skip && hs.id === skip.id)) continue;
    if (hs.kind === 'gap' || (hs.kind === 'thing' && !hs.onItem && !hs.operate)) continue;
    const [x, y, w, h] = hs.rect;
    const cx = x + w / 2;
    let cy = hs.kind === 'npc' ? y + 10 : y + h / 2;
    if (hs.kind === 'exit') cy = Math.max(y + 30, Math.min(y + h - 30, 330));
    const col = COLORS[hs.kind] || '#fff';
    g.beginPath();
    g.arc(cx, cy, 6, 0, Math.PI * 2);
    g.fillStyle = col;
    g.fill();
    g.lineWidth = 2;
    g.strokeStyle = '#1a1020';
    g.stroke();
    g.font = font(13, 'bold');
    const tw = g.measureText(hs.label).width + 14;
    let tx = cx - tw / 2;
    tx = Math.max(6, Math.min(1018 - tw, tx));
    fillRound(g, tx, cy - 30, tw, 20, 10, 'rgba(22,14,30,0.86)');
    g.strokeStyle = col;
    g.lineWidth = 1.5;
    g.stroke();
    g.fillStyle = col;
    g.textAlign = 'left';
    g.fillText(hs.label, tx + 7, cy - 15);
  }
}
