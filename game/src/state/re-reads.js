// What Mags last read at each hotspot. When the evening changes a place, its words change with it:
// looking again at something whose words have changed since is a re-read, and the label shows a ✦ until you do.
export function noteReading(state, id, text) {
  if (!state.lastRead) state.lastRead = {};
  const before = state.lastRead[id];
  if (before !== undefined && before !== text) state.rereads = (state.rereads || 0) + 1;
  state.lastRead[id] = text;
}

export function hasChanged(state, hs) {
  const before = state.lastRead && state.lastRead[hs.id];
  return before !== undefined && hs.look !== undefined && before !== hs.look;
}

export function changedCount(state, list) {
  return list.filter((hs) => hasChanged(state, hs)).length;
}
