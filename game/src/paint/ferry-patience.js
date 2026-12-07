import { poly, fillRound, line, vgrad, oval } from './brush-kit.js';
import { lightPool } from './light-pool.js';
import { rimEdge } from './sunset-rim.js';

// The Patience: Odo's ferry, moored with her bow to the quay, sail half-furled and cabin lamps already lit.
export function paintFerry(g) {
  rigging(g);
  sail(g);
  hull(g);
  cabin(g);
  gangplank(g);
}

function rigging(g) {
  line(g, 900, 350, 900, 104, 6, '#2a1a16');
  rimEdge(g, 903, 350, 903, 110, 1.5, 0.5);
  line(g, 900, 112, 646, 344, 1, 'rgba(40,25,20,0.8)');
  line(g, 900, 112, 996, 344, 1, 'rgba(40,25,20,0.8)');
  line(g, 900, 200, 700, 344, 1, 'rgba(40,25,20,0.5)');
  poly(g, [900, 104, 936, 110, 900, 117], '#c85a48');
  line(g, 880, 300, 990, 300, 4, '#2a1a16');
}

function sail(g) {
  const gr = g.createLinearGradient(904, 0, 980, 0);
  gr.addColorStop(0, '#9a8466');
  gr.addColorStop(1, '#f0d29a');
  poly(g, [904, 130, 980, 298, 904, 298], gr);
  poly(g, [904, 130, 936, 298, 904, 298], 'rgba(60,40,40,0.28)');
  for (let k = 1; k < 5; k++) line(g, 904, 130 + k * 34, 904 + (k * 34 * 76) / 168, 130 + k * 34, 1, 'rgba(90,60,40,0.35)');
  rimEdge(g, 904, 130, 980, 298, 2, 0.6);
}

function hull(g) {
  poly(g, [636, 344, 1000, 344, 976, 414, 664, 414], vgrad(g, 344, 414, ['#7a3a2c', '#4a2220', '#2c1418']));
  for (let k = 1; k < 4; k++) {
    const y = 344 + k * 17;
    line(g, 636 + k * 7, y, 1000 - k * 6, y, 1.5, 'rgba(20,8,8,0.45)');
  }
  poly(g, [636, 344, 1000, 344, 996, 356, 640, 356], '#9a5438');
  rimEdge(g, 636, 344, 1000, 344, 2.5, 0.7);
  for (const px of [880, 920, 960]) {
    oval(g, px, 376, 7, 7, '#2a1416');
    oval(g, px, 376, 5, 5, '#ffc870');
    lightPool(g, px, 376, 16, '#ffb050', 0.35);
  }
  g.fillStyle = '#f0d4a0';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('PATIENCE', 760, 392);
  oval(g, 690, 414, 60, 5, 'rgba(10,6,20,0.45)');
}

function cabin(g) {
  fillRound(g, 712, 292, 130, 54, 6, '#4a2c26');
  poly(g, [706, 294, 848, 294, 838, 282, 716, 282], '#2c1a18');
  rimEdge(g, 716, 282, 838, 282, 2, 0.6);
  rimEdge(g, 842, 294, 842, 344, 2, 0.4);
  for (const wx of [728, 790]) {
    fillRound(g, wx, 304, 30, 20, 3, '#ffc26a');
    line(g, wx + 15, 304, wx + 15, 324, 1.5, 'rgba(60,30,20,0.7)');
    lightPool(g, wx + 15, 314, 34, '#ffb050', 0.4);
  }
  g.beginPath();
  g.arc(826, 320, 9, 0, Math.PI * 2);
  g.lineWidth = 5;
  g.strokeStyle = '#e8e0d0';
  g.stroke();
  g.beginPath();
  g.arc(826, 320, 9, -0.4, 0.4);
  g.strokeStyle = '#c84838';
  g.stroke();
}

function gangplank(g) {
  poly(g, [686, 350, 728, 350, 732, 438, 676, 438], '#7a5a3a');
  for (let y = 360; y < 436; y += 12) line(g, 682, y, 730, y, 2, 'rgba(30,15,10,0.5)');
  rimEdge(g, 728, 350, 732, 438, 2, 0.45);
  line(g, 680, 352, 672, 440, 2, 'rgba(200,170,130,0.7)');
}
