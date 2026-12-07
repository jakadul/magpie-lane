import { STRIP } from '../core/layout.js';
import { font } from './text-kit.js';
import { fillRound, line, oval, poly } from '../paint/brush-kit.js';

// Three big buttons at the right of the satchel strip: the memory journal, the town map, and a hint
// in Mags's own words. Each has its key, so the hands never leave the keyboard.
export const STRIP_BUTTONS = [
  { id: 'journal', label: 'JOURNAL', key: 'L', mode: 'ledger' },
  { id: 'map', label: 'MAP', key: 'M', mode: 'map' },
  { id: 'hint', label: 'HINT', key: 'H', mode: null },
];

export function buttonRect(i) {
  return { x: 640 + i * 126, y: STRIP.y + 8, w: 118, h: 62 };
}

export function stripButtonAt(x, y) {
  for (let i = 0; i < STRIP_BUTTONS.length; i++) {
    const r = buttonRect(i);
    if (x >= r.x && y >= r.y && x < r.x + r.w && y < r.y + r.h) return STRIP_BUTTONS[i];
  }
  return null;
}

export function drawStripButtons(g, state) {
  STRIP_BUTTONS.forEach((b, i) => {
    const r = buttonRect(i);
    const m = state.mouse;
    const on = state.mode === b.mode || (m.x >= r.x && m.y >= r.y && m.x < r.x + r.w && m.y < r.y + r.h);
    fillRound(g, r.x, r.y, r.w, r.h, 10, on ? 'rgba(244,210,122,0.22)' : 'rgba(255,240,210,0.08)');
    g.lineWidth = 2;
    g.strokeStyle = on ? '#f4d27a' : 'rgba(201,162,74,0.6)';
    g.stroke();
    icon(g, b.id, r.x + 28, r.y + 31);
    g.textAlign = 'left';
    g.font = font(12, 'bold');
    g.fillStyle = '#f4e6c8';
    g.fillText(b.label, r.x + 50, r.y + 28);
    g.font = font(11, 'bold');
    g.fillStyle = 'rgba(232,210,168,0.7)';
    g.fillText(`key ${b.key}`, r.x + 52, r.y + 45);
  });
}

function icon(g, id, x, y) {
  if (id === 'journal') {
    fillRound(g, x - 15, y - 12, 14, 24, 2, '#c9a24a');
    fillRound(g, x + 1, y - 12, 14, 24, 2, '#e0bc5a');
    line(g, x, y - 12, x, y + 12, 2, '#6a4a1a');
    for (let k = 0; k < 3; k++) line(g, x + 4, y - 6 + k * 6, x + 12, y - 6 + k * 6, 1, '#6a4a1a');
  } else if (id === 'map') {
    poly(g, [x - 16, y - 10, x - 5, y - 13, x + 5, y - 10, x + 16, y - 13, x + 16, y + 11, x + 5, y + 14, x - 5, y + 11, x - 16, y + 14], '#d8c8a0');
    line(g, x - 5, y - 13, x - 5, y + 11, 1, '#8a7a5a');
    line(g, x + 5, y - 10, x + 5, y + 14, 1, '#8a7a5a');
    oval(g, x + 9, y - 2, 3, 3, '#c84a36');
  } else {
    oval(g, x, y - 3, 11, 11, '#ffd27a');
    oval(g, x - 3, y - 6, 3, 3, 'rgba(255,255,240,0.8)');
    fillRound(g, x - 5, y + 7, 10, 8, 2, '#9a8a6a');
  }
}
