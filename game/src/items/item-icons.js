import { oval, line, poly, fillRound } from '../paint/brush-kit.js';

// Each object drawn inside a box (x, y, w, h). With a tint, the shape is drawn in that one colour: the ghost of a gap.
export function drawItemIcon(g, id, x, y, w, h, tint = null) {
  const c = (col) => tint || col;
  const cx = x + w / 2;
  const cy = y + h / 2;
  const s = Math.min(w, h);
  switch (id) {
    case 'bead':
      oval(g, cx, cy, s * 0.34, s * 0.34, c('#3aa88a'));
      oval(g, cx - s * 0.1, cy - s * 0.12, s * 0.1, s * 0.07, c('#d8fff0'));
      break;
    case 'specs': {
      const r = Math.min(h * 0.38, w * 0.2);
      g.lineWidth = Math.max(2, r * 0.28);
      g.strokeStyle = c('#d9b24a');
      g.beginPath(); g.arc(cx - r * 1.25, cy, r, 0, Math.PI * 2); g.stroke();
      g.beginPath(); g.arc(cx + r * 1.25, cy, r, 0, Math.PI * 2); g.stroke();
      line(g, cx - r * 0.3, cy - r * 0.2, cx + r * 0.3, cy - r * 0.2, g.lineWidth, c('#d9b24a'));
      if (!tint) { oval(g, cx - r * 1.25, cy, r * 0.8, r * 0.8, 'rgba(200,230,255,0.3)'); oval(g, cx + r * 1.25, cy, r * 0.8, r * 0.8, 'rgba(200,230,255,0.3)'); }
      break;
    }
    case 'boathook':
      if (h > w * 2) {
        line(g, cx, y + h, cx, y + 10, Math.max(3, w * 0.18), c('#8a6a3a'));
        g.lineWidth = Math.max(3, w * 0.16); g.strokeStyle = c('#9aa0a8');
        g.beginPath(); g.arc(cx + w * 0.22, y + 12, w * 0.22, Math.PI, Math.PI * 2.2); g.stroke();
      } else {
        line(g, x + 6, y + h - 6, x + w - 8, y + 10, Math.max(3, s * 0.1), c('#8a6a3a'));
        g.lineWidth = Math.max(2, s * 0.08); g.strokeStyle = c('#9aa0a8');
        g.beginPath(); g.arc(x + w - 12, y + 10, s * 0.12, Math.PI, Math.PI * 2.3); g.stroke();
      }
      break;
    case 'key':
      g.lineWidth = Math.max(3, s * 0.1); g.strokeStyle = c('#e0b84a');
      g.beginPath(); g.arc(cx, y + s * 0.26, s * 0.17, 0, Math.PI * 2); g.stroke();
      line(g, cx, y + s * 0.42, cx, y + h - 4, Math.max(3, s * 0.1), c('#e0b84a'));
      fillRound(g, cx, y + h - s * 0.26, s * 0.22, s * 0.1, 2, c('#e0b84a'));
      fillRound(g, cx, y + h - s * 0.12, s * 0.16, s * 0.08, 2, c('#e0b84a'));
      break;
    case 'cuckoo':
      oval(g, cx, cy + 2, s * 0.32, s * 0.24, c('#a8703a'));
      oval(g, cx + s * 0.22, cy - s * 0.14, s * 0.16, s * 0.15, c('#a8703a'));
      poly(g, [cx + s * 0.36, cy - s * 0.16, cx + s * 0.5, cy - s * 0.1, cx + s * 0.36, cy - s * 0.06], c('#e0a030'));
      poly(g, [cx - s * 0.3, cy, cx - s * 0.52, cy - s * 0.12, cx - s * 0.48, cy + s * 0.06], c('#7a4a22'));
      if (!tint) oval(g, cx + s * 0.25, cy - s * 0.17, 2, 2, '#1a1010');
      break;
    case 'whistle':
      fillRound(g, x + 4, cy - h * 0.2, w - 8, h * 0.4, h * 0.2, c('#b8bcc8'));
      for (let i = 0; i < 4; i++) oval(g, x + w * 0.4 + i * w * 0.12, cy, 2, 2, c('#4a4a58'));
      break;
    case 'ladle':
      if (h > w * 1.6) {
        line(g, cx, y + 4, cx, y + h - s * 0.5, Math.max(3, w * 0.14), c('#c8763a'));
        oval(g, cx, y + h - s * 0.32, s * 0.4, s * 0.28, c('#c8763a'));
        if (!tint) oval(g, cx - 3, y + h - s * 0.38, s * 0.16, s * 0.08, 'rgba(255,220,170,0.6)');
      } else {
        line(g, x + 6, y + 8, cx + s * 0.1, cy + s * 0.08, Math.max(3, s * 0.08), c('#c8763a'));
        oval(g, cx + s * 0.18, cy + s * 0.16, s * 0.2, s * 0.15, c('#c8763a'));
      }
      break;
    case 'oil':
      fillRound(g, x + w * 0.18, y + h * 0.28, w * 0.64, h * 0.68, 6, c('#7a4a1a'));
      fillRound(g, x + w * 0.22, y + h * 0.42, w * 0.56, h * 0.5, 4, c('#e0a030'));
      fillRound(g, x + w * 0.32, y + h * 0.12, w * 0.36, h * 0.18, 3, c('#5a3a22'));
      if (!tint) fillRound(g, x + w * 0.28, y + h * 0.56, w * 0.44, h * 0.16, 2, '#f2e6c8');
      break;
    case 'kettle':
      oval(g, cx, cy + h * 0.1, w * 0.32, h * 0.32, c('#c8763a'));
      poly(g, [cx + w * 0.26, cy + h * 0.06, cx + w * 0.48, cy - h * 0.2, cx + w * 0.44, cy - h * 0.24, cx + w * 0.2, cy - h * 0.06], c('#a85a2a'));
      g.lineWidth = 3; g.strokeStyle = c('#7a3a1a');
      g.beginPath(); g.arc(cx, cy - h * 0.14, w * 0.2, Math.PI, Math.PI * 2); g.stroke();
      break;
    case 'letter':
      fillRound(g, x + w * 0.1, y + h * 0.24, w * 0.8, h * 0.54, 3, c('#efe2c4'));
      poly(g, [x + w * 0.1, y + h * 0.26, cx, cy + h * 0.06, x + w * 0.9, y + h * 0.26], c('#d8c8a4'));
      if (!tint) oval(g, cx, cy + h * 0.05, s * 0.1, s * 0.1, '#b8402e');
      break;
    case 'button':
      oval(g, cx, cy, s * 0.3, s * 0.3, c('#c9a24a'));
      oval(g, cx, cy, s * 0.22, s * 0.22, c('#e0bc5a'));
      if (!tint) for (const [dx, dy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) oval(g, cx + dx * s * 0.07, cy + dy * s * 0.07, s * 0.035, s * 0.035, '#6a4a1a');
      break;
    case 'seal':
      fillRound(g, cx - s * 0.1, y + h * 0.08, s * 0.2, h * 0.5, 4, c('#6a4428'));
      fillRound(g, cx - s * 0.28, y + h * 0.56, s * 0.56, h * 0.26, 4, c('#c9a24a'));
      if (!tint) {
        line(g, cx, y + h * 0.6, cx, y + h * 0.78, 2, '#6a4a1a');
        line(g, cx - s * 0.1, y + h * 0.66, cx + s * 0.1, y + h * 0.66, 2, '#6a4a1a');
      }
      break;
    case 'thimble':
      poly(g, [cx - s * 0.24, cy + s * 0.3, cx - s * 0.18, cy - s * 0.24, cx + s * 0.18, cy - s * 0.24, cx + s * 0.24, cy + s * 0.3], c('#c8ccd8'));
      oval(g, cx, cy - s * 0.24, s * 0.18, s * 0.07, c('#e8ecf4'));
      if (!tint) for (let k = 0; k < 4; k++) line(g, cx - s * 0.18, cy - s * 0.1 + k * s * 0.1, cx + s * 0.18, cy - s * 0.1 + k * s * 0.1, 1, 'rgba(90,90,110,0.6)');
      break;
    case 'tidebook':
      fillRound(g, x + w * 0.14, y + h * 0.16, w * 0.72, h * 0.7, 3, c('#2a4a6a'));
      fillRound(g, x + w * 0.2, y + h * 0.2, w * 0.6, h * 0.62, 2, c('#3a5e86'));
      if (!tint) {
        g.lineWidth = 2; g.strokeStyle = '#e8d8a8';
        g.beginPath(); g.moveTo(x + w * 0.28, cy); g.quadraticCurveTo(cx, cy - h * 0.18, x + w * 0.72, cy); g.stroke();
      }
      break;
    default:
      oval(g, cx, cy, s * 0.3, s * 0.3, c('#999'));
  }
}
