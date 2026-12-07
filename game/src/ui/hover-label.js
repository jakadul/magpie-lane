import { W } from '../core/layout.js';
import { font } from './text-kit.js';
import { fillRound } from '../paint/brush-kit.js';

// The label beside the cursor: what a click does, and (in warm red) who will mind.
export function drawHoverLabel(g, state, intent) {
  if (!intent.label) return;
  const { x, y } = state.mouse;
  g.font = font(15, 'bold');
  const w1 = g.measureText(intent.label).width;
  let w2 = 0;
  const warn = intent.kind === 'pick' ? null : intent.warn;
  if (warn) {
    g.font = font(13, 'bold');
    w2 = g.measureText(warn).width;
  }
  const w = Math.max(w1, w2) + 22;
  const h = warn ? 46 : 28;
  let bx = x + 26;
  let by = y + 10;
  if (bx + w > W - 6) bx = x - w - 12;
  if (by + h > 560) by = y - h - 8;
  fillRound(g, bx, by, w, h, 8, 'rgba(22,14,30,0.92)');
  g.lineWidth = 2;
  g.strokeStyle = warn ? '#e0603a' : '#c9a24a';
  g.stroke();
  g.textAlign = 'left';
  g.font = font(15, 'bold');
  g.fillStyle = '#f6ecd8';
  g.fillText(intent.label, bx + 11, by + 19);
  if (warn) {
    g.font = font(13, 'bold');
    g.fillStyle = '#ff9a70';
    g.fillText(warn, bx + 11, by + 38);
  }
}
