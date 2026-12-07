import { oval } from './brush-kit.js';

// A live fire inside a firebox: a bed of embers and tongues of flame that lick upward and flicker with time.
export function hearthFire(g, x, y, w, h, t) {
  g.save();
  g.beginPath();
  g.rect(x, y, w, h);
  g.clip();
  const bed = g.createLinearGradient(0, y, 0, y + h);
  bed.addColorStop(0, '#2a0c06');
  bed.addColorStop(0.6, '#7a2a0c');
  bed.addColorStop(1, '#ff8a2a');
  g.fillStyle = bed;
  g.fillRect(x, y, w, h);
  const n = Math.max(4, Math.floor(w / 18));
  for (let i = 0; i < n; i++) {
    const fx = x + ((i + 0.5) * w) / n;
    const sway = Math.sin(t * 7 + i * 1.7) * 4;
    const fh = h * (0.55 + 0.3 * Math.abs(Math.sin(t * 5.3 + i * 2.3)));
    tongue(g, fx, y + h, w / n, fh, sway, ['rgba(255,110,30,0.9)', 'rgba(255,190,60,0.7)', 'rgba(255,240,170,0)']);
    tongue(g, fx, y + h, w / n / 2, fh * 0.6, sway * 0.6, ['rgba(255,240,180,0.95)', 'rgba(255,220,120,0.5)', 'rgba(255,255,220,0)']);
  }
  for (let i = 0; i < 7; i++) {
    const ex = x + ((i * 37 + Math.floor(t * 3) * 13) % w);
    oval(g, ex, y + h - 3, 4, 2.5, 'rgba(255,200,90,0.9)');
  }
  g.restore();
}

function tongue(g, x, base, w, h, sway, stops) {
  const gr = g.createLinearGradient(0, base, 0, base - h);
  stops.forEach((c, i) => gr.addColorStop(i / (stops.length - 1), c));
  g.fillStyle = gr;
  g.beginPath();
  g.moveTo(x - w * 0.6, base);
  g.quadraticCurveTo(x - w * 0.5 + sway * 0.3, base - h * 0.5, x + sway, base - h);
  g.quadraticCurveTo(x + w * 0.5 + sway * 0.3, base - h * 0.5, x + w * 0.6, base);
  g.closePath();
  g.fill();
}
