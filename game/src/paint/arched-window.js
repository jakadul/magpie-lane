import { roundRect, line, poly, oval } from './brush-kit.js';
import { duskSky } from './sky-wash.js';

// A tall arched window looking out over the harbour at dusk, with a slanted shaft of evening light
// falling across the room. Indoor scenes use it so every room shows the same hour outside.
export function archWindow(g, x, y, w, h, rng, { shaftTo = null } = {}) {
  g.save();
  archPath(g, x, y, w, h);
  g.clip();
  duskSky(g, x, y, w, h, rng);
  const sea = y + h * 0.72;
  g.fillStyle = '#2c2440';
  g.fillRect(x, sea, w, h - (sea - y));
  for (let i = 0; i < 6; i++) oval(g, x + w * 0.7 + (rng() - 0.5) * 30, sea + 6 + i * 6, 10 + rng() * 12, 1, 'rgba(255,180,110,0.45)');
  let rx = x - 6;
  while (rx < x + w) {
    const rw = 16 + rng() * 18;
    const rh = 14 + rng() * 26;
    poly(g, [rx, sea + 4, rx, sea - rh, rx + rw / 2, sea - rh - 9, rx + rw, sea - rh, rx + rw, sea + 4], '#1e1828');
    if (rng() < 0.5) {
      g.fillStyle = '#ffc66a';
      g.fillRect(rx + rw / 2 - 2, sea - rh + 6, 4, 5);
    }
    rx += rw - 2;
  }
  g.restore();
  archPath(g, x, y, w, h);
  g.lineWidth = 10;
  g.strokeStyle = '#3a2a22';
  g.stroke();
  line(g, x + w / 2, y + 4, x + w / 2, y + h, 5, '#3a2a22');
  line(g, x, y + h * 0.45, x + w, y + h * 0.45, 5, '#3a2a22');
  line(g, x - 10, y + h + 6, x + w + 10, y + h + 6, 10, '#5a4a52');
  if (shaftTo) lightShaft(g, x, y, w, h, shaftTo);
}

function archPath(g, x, y, w, h) {
  g.beginPath();
  g.moveTo(x, y + h);
  g.lineTo(x, y + w / 2);
  g.arc(x + w / 2, y + w / 2, w / 2, Math.PI, 0);
  g.lineTo(x + w, y + h);
  g.closePath();
}

// Evening light leaning in from the window and landing on the floor as a warm trapezoid.
function lightShaft(g, x, y, w, h, to) {
  g.save();
  g.globalCompositeOperation = 'lighter';
  const gr = g.createLinearGradient(x, y + h * 0.4, to.x, to.y);
  gr.addColorStop(0, 'rgba(255,170,100,0.22)');
  gr.addColorStop(1, 'rgba(255,170,100,0)');
  g.fillStyle = gr;
  g.beginPath();
  g.moveTo(x + 4, y + h * 0.35);
  g.lineTo(x + w - 4, y + h * 0.35);
  g.lineTo(to.x + to.w, to.y);
  g.lineTo(to.x, to.y);
  g.closePath();
  g.fill();
  g.restore();
  roundRect(g, to.x, to.y - 6, to.w, 12, 6);
  g.fillStyle = 'rgba(255,190,120,0.12)';
  g.fill();
}
