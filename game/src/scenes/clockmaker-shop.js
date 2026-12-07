import { plankWall, floorboards } from '../paint/timber-and-stone.js';
import { duskSky } from '../paint/sky-wash.js';
import { townHill } from '../paint/rooftops.js';
import { clockFace } from '../paint/clock-faces.js';
import { poly, fillRound, line } from '../paint/brush-kit.js';
import { lightPool } from '../paint/light-pool.js';

// WREN'S CLOCK SHOP: forty clocks that disagree, a workbench lamp, and the winding key on its hook.
export const shop = {
  id: 'shop',
  title: "Wren's Clock Shop",
  light: { x: 600, y: 300 },
  paint(g, rng) {
    plankWall(g, 0, 40, 1024, 372, rng, '#6e4c34', '#3a281e');
    windowView(g, rng);
    const spots = [[90, 110, 26], [150, 170, 18], [210, 100, 22], [400, 96, 30], [470, 160, 16], [520, 92, 20], [600, 150, 26], [660, 96, 16], [120, 250, 20], [440, 240, 18], [530, 226, 14], [190, 320, 14]];
    spots.forEach(([x, y, r]) => clockFace(g, x, y, r, rng.int(1, 12), rng.int(0, 59), { rim: rng() < 0.5 ? '#7a5a2a' : '#4a3a2a' }));
    grandfather(g);
    hookBoard(g);
    towerArch(g);
    floorboards(g, 0, 412, 1024, 88, 560, '#5a3a26', '#2a1a12');
    workbench(g);
  },
  drawLive(g, state, t) {
    lightPool(g, 600, 330, 230, '#ffcf7a', 0.5 + Math.sin(t * 3) * 0.02);
    const sw = Math.sin(t * 2.2) * 10;
    line(g, 940, 310, 940 + sw, 380, 3, '#c9a24a');
    g.beginPath();
    g.arc(940 + sw, 384, 9, 0, Math.PI * 2);
    g.fillStyle = '#e0b850';
    g.fill();
  },
  things(state) {
    return [
      { id: 'clocks', kind: 'thing', label: 'Wall of clocks', rect: [70, 70, 620, 130], walk: { x: 400, y: 456 }, look: 'Forty clocks, forty opinions. Not one of them says nine.' },
      { id: 'window', kind: 'thing', label: 'Shop window', rect: [730, 90, 150, 150], walk: { x: 800, y: 456 }, look: 'The lamps of Saltmarrow coming on, one by one.' },
      {
        id: 'tall', kind: 'thing', label: 'Grandfather clock', rect: [904, 110, 76, 330], walk: { x: 880, y: 470 },
        look: state.clock.running ? `Ticking again, in step with the tower. ${state.clock.actsLeft} acts to nine.` : 'Stopped at eight, like the tower. Wren says it sulks in sympathy.',
      },
      {
        id: 'benchlamp', kind: 'thing', label: "Wren's lamp", rect: [560, 300, 80, 60], walk: { x: 600, y: 466 },
        look: state.items.specs.where === 'owner' ? 'Wren is working by her lamp again, nose an inch from a spring.' : "A lamp burning for a woman who can't see what it lights.",
      },
      {
        id: 'hookboard', kind: 'thing', label: 'Hook board', rect: [250, 214, 100, 20], walk: { x: 300, y: 462 },
        look: state.items.key.where === 'home' ? 'One brass hook, one brass key. Wren can see it from her bench.' : state.items.key.lent ? 'An empty hook. Lent, not lost: it goes back before nine.' : "An empty hook where the winding key was. Wren keeps glancing at it.",
      },
      { id: 'bench', kind: 'thing', label: 'Workbench', rect: [380, 360, 400, 60], walk: { x: 520, y: 460 }, look: 'Springs, pins and a half-painted cuckoo. Wren works by the lamp.' },
      { id: 'arch', kind: 'exit', label: '← Bell tower stair', rect: [10, 196, 80, 250], walk: { x: 70, y: 474 }, to: 'tower', entry: 880 },
      { id: 'east', kind: 'exit', label: 'To the quay →', rect: [988, 220, 36, 280], walk: { x: 954, y: 474 }, to: 'quay', entry: 110 },
    ];
  },
};

function windowView(g, rng) {
  g.save();
  g.beginPath();
  g.rect(736, 96, 138, 138);
  g.clip();
  duskSky(g, 736, 96, 138, 138, rng);
  townHill(g, 720, 900, 236, rng, { tone: '#2a2036' });
  g.restore();
  g.lineWidth = 8;
  g.strokeStyle = '#3a2416';
  g.strokeRect(732, 92, 146, 146);
  line(g, 805, 92, 805, 238, 5, '#3a2416');
  line(g, 732, 165, 878, 165, 5, '#3a2416');
}

function grandfather(g) {
  fillRound(g, 904, 110, 76, 330, 8, '#3c2416');
  fillRound(g, 912, 120, 60, 60, 30, '#5a3a22');
  clockFace(g, 942, 150, 24, 8, 0);
  fillRound(g, 918, 196, 48, 230, 6, '#2a180e');
}

function hookBoard(g) {
  fillRound(g, 252, 212, 96, 90, 6, '#5a3a22');
  for (const x of [276, 300, 324]) line(g, x, 226, x, 236, 4, '#c9a24a');
}

function towerArch(g) {
  fillRound(g, 10, 196, 80, 260, 40, '#2a2030');
  fillRound(g, 20, 210, 60, 246, 30, '#14101c');
  for (let i = 0; i < 5; i++) fillRound(g, 26 + i * 6, 420 - i * 34, 54 - i * 10, 10, 2, '#3a3448');
}

function workbench(g) {
  poly(g, [380, 362, 780, 362, 790, 380, 370, 380], '#8a6038');
  fillRound(g, 376, 380, 412, 40, 4, '#5a3a22');
  line(g, 600, 362, 600, 300, 4, '#2a3a2a');
  poly(g, [570, 300, 630, 300, 616, 278, 584, 278], '#2f5a3a');
  for (let i = 0; i < 6; i++) fillRound(g, 640 + i * 18, 350, 10, 10, 5, i % 2 ? '#c9a24a' : '#9a9a9a');
}
