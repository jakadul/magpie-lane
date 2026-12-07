// Reads ?shot=<name>&seed=<n> so a screenshot is a deterministic state of the real game.
export function readUrlState(search = location.search) {
  const q = new URLSearchParams(search);
  return { shot: q.get('shot'), seed: Number(q.get('seed')) || 7 };
}
