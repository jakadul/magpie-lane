// Each townsperson keeps a list of what they saw Mags do. Dialogue, trust and the epilogue are read from it.
export function remember(state, who, event) {
  const list = state.memory[who];
  if (!list) return null;
  const e = { ...event, act: state.acts.length };
  list.push(e);
  return e;
}

export function recalls(state, who, type, item) {
  const list = state.memory[who];
  if (!list) return false;
  return list.some((e) => e.type === type && (item === undefined || e.item === item));
}

export function memoriesOf(state, who) {
  return state.memory[who] || [];
}

export function lastMemory(state, who) {
  const list = memoriesOf(state, who);
  return list.length ? list[list.length - 1] : null;
}
