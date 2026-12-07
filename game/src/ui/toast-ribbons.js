import { TOAST_LIFE } from './toast-queue.js';
import { font } from './text-kit.js';
import { fillRound } from '../paint/brush-kit.js';
import { speechRect } from './dialogue-box.js';

// Consequence ribbons across the top of the scene (under the speech panel while someone talks): red when a gap
// opens, green when one mends.
const KIND = {
  gap: ['#7a2418', '#ffe2c8'],
  mend: ['#1e5a40', '#dff8e8'],
  bell: ['#7a5a12', '#fff2c8'],
  lent: ['#1a4a5a', '#dff6fb'],
  info: ['#2a2236', '#f4e6c8'],
};

export function drawToasts(g, state) {
  const talk = speechRect(g, state);
  const top = talk ? talk.y + talk.h + 10 : 68;
  state.toasts.forEach((t, i) => {
    const fade = Math.min(1, (TOAST_LIFE - t.age) / 0.4, t.age / 0.12 + 0.2);
    const [bg, fg] = KIND[t.kind] || KIND.info;
    g.save();
    g.globalAlpha = Math.max(0, Math.min(1, fade));
    g.font = font(14, 'bold');
    const w = g.measureText(t.text).width + 36;
    const x = 600 - w / 2;
    const y = top + i * 34;
    fillRound(g, x, y, w, 28, 6, bg);
    g.lineWidth = 2;
    g.strokeStyle = 'rgba(255,230,190,0.5)';
    g.stroke();
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.fillText(t.text, 600, y + 19);
    g.restore();
  });
}
