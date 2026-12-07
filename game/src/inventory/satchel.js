// Mags's satchel: an ordered list of item ids and the one she is holding ready to use.
export const SATCHEL_SLOTS = 8;

export function addToBag(state, id) {
  if (!state.bag.includes(id)) state.bag.push(id);
}

export function removeFromBag(state, id) {
  state.bag = state.bag.filter((b) => b !== id);
  if (state.selected === id) state.selected = null;
}

export function hasItem(state, id) {
  return state.bag.includes(id);
}

export function selectItem(state, id) {
  state.selected = state.selected === id ? null : id;
}
