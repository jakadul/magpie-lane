import { oval, line } from './brush-kit.js';

// A painted clock face with its own wrong hour: no two clocks in Saltmarrow agree.
export function clockFace(g, x, y, r, hour, minute, { rim = '#7a5a2a', face = '#efe2c2' } = {}) {
  oval(g, x, y + r * 0.08, r * 1.12, r * 1.12, 'rgba(10,5,5,0.35)');
  oval(g, x, y, r * 1.1, r * 1.1, rim);
  oval(g, x, y, r, r, face);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    line(g, x + Math.cos(a) * r * 0.8, y + Math.sin(a) * r * 0.8, x + Math.cos(a) * r * 0.9, y + Math.sin(a) * r * 0.9, Math.max(1, r * 0.06), '#3a2a1a');
  }
  const ha = ((hour % 12) / 12 + minute / 720) * Math.PI * 2 - Math.PI / 2;
  const ma = (minute / 60) * Math.PI * 2 - Math.PI / 2;
  line(g, x, y, x + Math.cos(ha) * r * 0.5, y + Math.sin(ha) * r * 0.5, Math.max(1.5, r * 0.09), '#2a1a10');
  line(g, x, y, x + Math.cos(ma) * r * 0.75, y + Math.sin(ma) * r * 0.75, Math.max(1, r * 0.06), '#2a1a10');
  oval(g, x, y, r * 0.08, r * 0.08, '#2a1a10');
}

// Brass gear teeth, for the tower's open works.
export function gear(g, x, y, r, teeth, rot, color) {
  g.save();
  g.translate(x, y);
  g.rotate(rot);
  g.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2;
    const rr = i % 2 ? r : r * 1.14;
    g.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  g.closePath();
  g.fillStyle = color;
  g.fill();
  oval(g, 0, 0, r * 0.55, r * 0.55, 'rgba(30,18,8,0.55)');
  oval(g, 0, 0, r * 0.16, r * 0.16, color);
  g.restore();
}
