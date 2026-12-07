import { ITEMS, itemsHomeIn } from './item-catalog.js';
import { drawItemIcon } from './item-icons.js';
import { isGap } from '../memory/gap-ledger.js';
import { nameOf } from '../actors/townsfolk.js';
import { fillRound } from '../paint/brush-kit.js';

// Objects at home are drawn where they live. A taken object leaves its ghost: a dashed outline and
// a tag saying who misses it. That empty place is the rule made visible.
export function drawItemProps(g, state, t) {
  for (const id of itemsHomeIn(state.scene)) {
    const it = ITEMS[id];
    const h = it.home;
    const s = state.items[id];
    if (s.where === 'home') {
      drawItemIcon(g, id, h.x, h.y, h.w, h.h);
      continue;
    }
    const gap = isGap(state, id);
    if (!gap && !s.lent) continue;
    const pulse = 0.55 + Math.sin(t * 3) * 0.2;
    g.save();
    g.globalAlpha = 0.45;
    drawItemIcon(g, id, h.x, h.y, h.w, h.h, gap ? '#ffd9a8' : '#bfe6ee');
    g.restore();
    g.save();
    g.setLineDash([6, 5]);
    g.lineWidth = 2;
    g.strokeStyle = gap ? `rgba(255,150,90,${pulse + 0.2})` : `rgba(160,220,235,${pulse + 0.2})`;
    g.strokeRect(h.x - 5, h.y - 5, h.w + 10, h.h + 10);
    g.restore();
    gapTag(g, h.x + h.w / 2, h.y - 12, gap ? `${nameOf(it.owner).toUpperCase()} MISSES THIS` : 'LENT · BACK BY NINE', gap);
  }
}

function gapTag(g, x, y, text, gap) {
  g.font = 'bold 12px Verdana, sans-serif';
  const w = g.measureText(text).width + 14;
  fillRound(g, x - w / 2, y - 14, w, 19, 9, gap ? 'rgba(120,30,20,0.92)' : 'rgba(20,70,90,0.92)');
  g.fillStyle = gap ? '#ffe2c8' : '#dff6fb';
  g.textAlign = 'center';
  g.fillText(text, x, y);
}
