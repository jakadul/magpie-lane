import { SCENE, STRIP, inRect } from '../core/layout.js';
import { ITEMS } from '../items/item-catalog.js';
import { pickHotspot } from './hotspot-picker.js';
import { verbFor } from './smart-verb.js';
import { slotAt } from '../inventory/inventory-strip.js';
import { choicesShowing } from '../dialogue/dialogue-runner.js';

// What the cursor is over and what a click would do there: the cursor's shape and label come from this.
export function cursorIntent(state) {
  const { x, y } = state.mouse;
  if (state.mode !== 'play') return { kind: 'point' };
  if (inRect(STRIP, x, y)) {
    const id = slotAt(state, x, y);
    if (!id) return { kind: 'point' };
    const it = ITEMS[id];
    return { kind: 'pick', label: state.selected === id ? `Put away ${it.short}` : `Hold ${it.short}`, warn: it.look };
  }
  if (!inRect(SCENE, x, y)) return { kind: 'point' };
  if (state.dialogue && !choicesShowing(state.dialogue)) return { kind: 'point' };
  const hs = pickHotspot(state, x, y);
  if (!hs) return { kind: state.selected ? 'use' : 'walk' };
  const v = verbFor(state, hs);
  return { kind: v.verb, label: v.label, warn: v.warn, hs };
}
