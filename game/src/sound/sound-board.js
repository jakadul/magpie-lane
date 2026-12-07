// Every sound is synthesised with WebAudio at the moment it plays: no files, no network.
let ac = null;

export function unlockAudio() {
  if (ac) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    ac = new AC();
  } catch {
    ac = null;
  }
}

function tone(freq, start, dur, type, gain) {
  if (!ac) return;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type;
  o.frequency.value = freq;
  const t0 = ac.currentTime + start;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  o.connect(g).connect(ac.destination);
  o.start(t0);
  o.stop(t0 + dur + 0.05);
}

// A bronze bell: a low partial and a bright inharmonic one, struck `count` times.
export function ringOut(count = 1) {
  for (let i = 0; i < Math.min(count, 9); i++) {
    tone(196, i * 0.55, 2.2, 'sine', 0.18);
    tone(196 * 2.76, i * 0.55, 1.1, 'sine', 0.06);
  }
}

export function pluck() {
  tone(660, 0, 0.18, 'triangle', 0.12);
  tone(990, 0.06, 0.16, 'triangle', 0.08);
}

export function gapThud() {
  tone(110, 0, 0.35, 'sine', 0.2);
  tone(92, 0.08, 0.4, 'sine', 0.12);
}

export function mendChime() {
  tone(523, 0, 0.3, 'sine', 0.1);
  tone(659, 0.09, 0.3, 'sine', 0.1);
  tone(784, 0.18, 0.4, 'sine', 0.1);
}

export function footTick() {
  tone(180 + Math.random() * 40, 0, 0.05, 'square', 0.015);
}
