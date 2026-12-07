import { ITEMS, itemsHomeIn } from './item-catalog.js';
import { isGap } from '../memory/gap-ledger.js';
import { nameOf } from '../actors/townsfolk.js';

// Things lying in the scene become hotspots; so do the empty places where taken things used to be.
export function itemHotspots(state) {
  const out = [];
  for (const id of itemsHomeIn(state.scene)) {
    const it = ITEMS[id];
    const h = it.home;
    const rect = [h.x - 6, h.y - 6, h.w + 12, h.h + 12];
    const walk = { x: h.x + h.w / 2, y: 470 };
    const s = state.items[id];
    if (s.where === 'home') out.push({ id: `item-${id}`, kind: 'item', item: id, label: cap(it.name), rect, walk, look: it.look });
    else if (isGap(state, id) || s.lent) {
      out.push({
        id: `gap-${id}`, kind: 'gap', item: id, label: `Empty spot (${it.short})`, rect, walk,
        look: s.lent ? `The ${it.short} is lent to me. It goes back here before nine.` : `${nameOf(it.owner)}'s ${it.short} used to be here. Someone will notice.`,
      });
    }
  }
  if (state.scene === 'tower' && state.flags.clockOpen && state.items.ladle.where === 'clock') {
    out.push({ id: 'item-ladle-works', kind: 'item', item: 'ladle', label: "Hessa's ladle (in the works)", rect: [620, 290, 60, 120], walk: { x: 640, y: 470 }, look: 'Wedged in the great wheel. That is what stopped the clock.' });
  }
  return out;
}

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}
