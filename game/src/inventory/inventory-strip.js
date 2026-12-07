import { STRIP } from '../core/layout.js';
import { ITEMS } from '../items/item-catalog.js';
import { drawItemIcon } from '../items/item-icons.js';
import { SATCHEL_SLOTS } from './satchel.js';
import { isGap } from '../memory/gap-ledger.js';
import { font } from '../ui/text-kit.js';
import { fillRound, vgrad } from '../paint/brush-kit.js';

// The satchel strip: big readable objects, each tagged with whose it really is.
export function slotRect(i) {
  return { x: 92 + i * 70, y: STRIP.y + 7, w: 62, h: 62 };
}

export function drawInventoryStrip(g, state) {
  g.fillStyle = vgrad(g, STRIP.y, STRIP.y + STRIP.h, ['#3a2a1e', '#22180f']);
  g.fillRect(STRIP.x, STRIP.y, STRIP.w, STRIP.h);
  g.fillStyle = '#c9a24a';
  g.fillRect(0, STRIP.y, STRIP.w, 2);
  g.save();
  g.translate(48, STRIP.y + 40);
  g.font = font(13, 'bold');
  g.fillStyle = '#e8d2a8';
  g.textAlign = 'center';
  g.fillText('SATCHEL', 0, 5);
  g.restore();
  for (let i = 0; i < SATCHEL_SLOTS; i++) {
    const r = slotRect(i);
    const id = state.bag[i];
    const sel = id && state.selected === id;
    fillRound(g, r.x, r.y, r.w, r.h, 10, sel ? '#f4d27a' : 'rgba(255,240,210,0.1)');
    g.lineWidth = 2;
    g.strokeStyle = sel ? '#fff2c8' : 'rgba(201,162,74,0.5)';
    g.stroke();
    if (!id) continue;
    drawItemIcon(g, id, r.x + 8, r.y + 6, r.w - 16, r.h - 18);
    const it = ITEMS[id];
    const s = state.items[id];
    let tag = 'MINE';
    let col = '#3a8a6a';
    if (s.lent) { tag = 'LENT'; col = '#2a7a9a'; } else if (s.gifted) { tag = 'GIVEN'; col = '#3a8a6a'; } else if (isGap(state, id)) { tag = it.owner.toUpperCase(); col = '#b8442e'; }
    g.font = font(10, 'bold');
    const tw = g.measureText(tag).width + 10;
    fillRound(g, r.x + r.w / 2 - tw / 2, r.y + r.h - 15, tw, 14, 7, col);
    g.fillStyle = '#fff6e6';
    g.textAlign = 'center';
    g.fillText(tag, r.x + r.w / 2, r.y + r.h - 4);
  }
}

export function slotAt(state, x, y) {
  for (let i = 0; i < SATCHEL_SLOTS; i++) {
    const r = slotRect(i);
    if (x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h) return state.bag[i] || null;
  }
  return null;
}
