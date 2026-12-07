import { STRIP } from '../core/layout.js';
import { ITEMS } from '../items/item-catalog.js';
import { nameOf, TOWNSFOLK } from '../actors/townsfolk.js';
import { missingList } from '../memory/gap-ledger.js';
import { font } from './text-kit.js';
import { fillRound } from '../paint/brush-kit.js';

// "Who misses what": the open gaps in town, the way Odo will hear about them on the quay.
export function drawMissingBoard(g, state) {
  const x = 540;
  const y = STRIP.y + 7;
  fillRound(g, x, y, 476, 64, 8, 'rgba(10,6,14,0.45)');
  g.textAlign = 'left';
  g.font = font(12, 'bold');
  g.fillStyle = '#ffb88a';
  g.fillText('WHO MISSES WHAT', x + 12, y + 16);
  g.fillStyle = 'rgba(244,230,200,0.55)';
  g.textAlign = 'right';
  g.fillText('L · what they remember', x + 466, y + 16);
  g.textAlign = 'left';
  const rows = missingList(state);
  if (!rows.length) {
    g.font = font(14, 'bold');
    g.fillStyle = '#8fe0b0';
    g.fillText('Nobody in Saltmarrow is missing a thing.', x + 12, y + 40);
    return;
  }
  rows.slice(0, 2).forEach((r, i) => {
    const yy = y + 36 + i * 20;
    g.fillStyle = TOWNSFOLK[r.owner].color;
    g.beginPath();
    g.arc(x + 18, yy - 5, 5, 0, Math.PI * 2);
    g.fill();
    g.font = font(14, 'bold');
    g.fillStyle = '#f4e6c8';
    const lead = `${nameOf(r.owner)} misses ${ITEMS[r.id].short}`;
    g.fillText(lead, x + 30, yy);
    const lw = g.measureText(lead).width;
    g.font = font(13, 'italic');
    g.fillStyle = r.lent ? '#8fd6e2' : '#ffa37a';
    g.fillText(`· ${r.how}`, x + 36 + lw, yy);
  });
  if (rows.length > 2) {
    g.font = font(12, 'bold');
    g.fillStyle = '#ffa37a';
    g.textAlign = 'right';
    g.fillText(`+${rows.length - 2} more`, x + 466, y + 56);
  }
}
