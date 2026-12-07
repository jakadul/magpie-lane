// One open conversation at a time: a speaker, the lines still to read, and (at the last line) the choices.
export function say(state, speaker, lines, choices = null) {
  state.dialogue = { speaker, lines: Array.isArray(lines) ? lines : [lines], i: 0, choices };
}

export function choicesShowing(d) {
  return !!(d && d.choices && d.i >= d.lines.length - 1);
}

export function advance(state) {
  const d = state.dialogue;
  if (!d) return;
  if (d.i < d.lines.length - 1) d.i += 1;
  else if (!d.choices) state.dialogue = null;
}

export function choose(state, index) {
  const d = state.dialogue;
  if (!choicesShowing(d)) return;
  const c = d.choices[index];
  if (!c) return;
  state.dialogue = null;
  c.run(state);
}

export function leaveChoice() {
  return { label: 'Leave', run: () => {} };
}
