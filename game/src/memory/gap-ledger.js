import { ITEMS, ITEM_IDS } from '../items/item-catalog.js';

// THE RULE: every object belongs to someone. When it is not where its owner left it, not in their hands,
// not lent and not given away, there is a GAP, and its owner misses it. Odo will not ferry anyone
// while a gap is open in Saltmarrow.
export function isGap(state, id) {
  const it = ITEMS[id];
  const s = state.items[id];
  if (!it || it.owner === 'mags') return false;
  if (s.gifted || s.settled || s.lent) return false;
  return s.where !== 'home' && s.where !== 'owner';
}

export function openGaps(state) {
  return ITEM_IDS.filter((id) => isGap(state, id));
}

// Lent things are not gaps yet, but they are owed back before the ninth bell.
export function owedItems(state) {
  return ITEM_IDS.filter((id) => state.items[id].lent && state.items[id].where === 'bag');
}

export function gapsOf(state, owner) {
  return openGaps(state).filter((id) => ITEMS[id].owner === owner);
}

// The lines of the "who misses what" board: owner, item, and how the gap opened.
export function missingList(state) {
  const rows = openGaps(state).map((id) => {
    const s = state.items[id];
    let how = 'you took it';
    if (s.where === 'clock') how = 'since Tuesday';
    else if (s.where === 'nest') how = 'since Monday';
    else if (s.where === 'gull') how = 'the gull has it';
    else if (s.where === 'used') how = 'used up';
    return { id, owner: ITEMS[id].owner, how, lent: false };
  });
  for (const id of owedItems(state)) rows.push({ id, owner: ITEMS[id].owner, how: 'lent, due by nine', lent: true });
  return rows;
}
