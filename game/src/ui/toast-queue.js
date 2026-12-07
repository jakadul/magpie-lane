// Short ribbons that announce a consequence the moment it happens (a gap opens, a gap mends, the clock runs).
export const TOAST_LIFE = 3.2;

export function toast(state, text, kind = 'info') {
  state.toasts.push({ text, kind, age: 0 });
  if (state.toasts.length > 2) state.toasts.shift();
}

export function ageToasts(state, dt) {
  for (const t of state.toasts) t.age += dt;
  state.toasts = state.toasts.filter((t) => t.age < TOAST_LIFE);
}
