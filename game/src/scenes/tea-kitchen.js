import { plankWall } from '../paint/timber-and-stone.js';
import { poly, fillRound, line, oval, vgrad } from '../paint/brush-kit.js';
import { lightPool } from '../paint/light-pool.js';
import { hearthFire } from '../paint/hearth-fire.js';
import { duskSky } from '../paint/sky-wash.js';
import { rimEdge } from '../paint/sunset-rim.js';

// HESSA'S TEA KITCHEN: a roaring stove, the last jar of lamp oil, and an empty hook where the ladle should hang.
export const kitchen = {
  id: 'kitchen',
  title: "Hessa's Tea Kitchen",
  light: { x: 790, y: 390 },
  paint(g, rng) {
    g.fillStyle = vgrad(g, 40, 412, ['#9a6640', '#6a4028']);
    g.fillRect(0, 40, 1024, 372);
    for (let i = 0; i < 400; i++) oval(g, rng() * 1024, 40 + rng() * 372, 6 + rng() * 20, 3 + rng() * 6, `rgba(${rng() < 0.5 ? '255,220,170' : '40,20,10'},0.06)`);
    tiles(g);
    duskWindow(g, rng);
    shelf(g);
    panRail(g);
    ladleHook(g);
    stove(g);
    door(g);
    plankWall(g, 0, 412, 1024, 88, rng, '#4a2e1e', '#24160e');
    table(g);
    loftStair(g);
  },
  drawLive(g, state, t) {
    const f = 0.8 + Math.sin(t * 11) * 0.08 + Math.sin(t * 5.3) * 0.06;
    hearthFire(g, 730, 360, 120, 52, t);
    lightPool(g, 790, 390, 280, '#ff8a3a', 0.55 * f);
    for (let i = 0; i < 3; i++) oval(g, 750 + i * 14 + Math.sin(t * 2 + i) * 4, 270 - ((t * 30 + i * 20) % 60), 6, 4, 'rgba(240,230,220,0.25)');
  },
  things(state) {
    return [
      {
        id: 'stove', kind: 'thing', label: 'Iron stove', rect: [680, 230, 220, 210], walk: { x: 700, y: 466 },
        look: state.items.ladle.where === 'home' ? 'Supper is being stirred properly at last. It smells like an apology accepted.' : 'Supper simmering, with nothing long enough to stir it.',
      },
      { id: 'teapot', kind: 'thing', label: 'Brown teapot', rect: [386, 366, 54, 34], walk: { x: 412, y: 466 }, look: state.flags.boarded ? 'Still warm.' : "Hessa's brown teapot. The one thing in Saltmarrow that nobody would miss." },
      { id: 'window', kind: 'thing', label: 'Kitchen window', rect: [86, 86, 110, 126], walk: { x: 140, y: 456 }, look: "Dusk on the harbour. Odo's ferry is still a dark shape by the quay." },
      { id: 'pans', kind: 'thing', label: 'Copper pans', rect: [490, 110, 170, 110], walk: { x: 560, y: 456 }, look: state.items.ladle.where === 'home' ? 'Pans for everything, and the ladle back in the middle of them like a queen.' : 'Pans for everything. Ladle for nothing.' },
      { id: 'shelf', kind: 'thing', label: 'Pantry shelf', rect: [170, 280, 210, 24], walk: { x: 270, y: 460 }, look: 'Pickles, flour, salt, and one jar of lamp oil.' },
      { id: 'loftstair', kind: 'exit', label: '← Up to the net loft', rect: [0, 200, 74, 290], walk: { x: 44, y: 474 }, to: 'loft', entry: 900 },
      { id: 'door', kind: 'exit', label: 'Down to the quay →', rect: [930, 200, 86, 250], walk: { x: 954, y: 474 }, to: 'quay', entry: 396 },
    ];
  },
};

function tiles(g) {
  for (let y = 230; y < 412; y += 22) for (let x = 660; x < 920; x += 22) fillRound(g, x + 1, y + 1, 20, 20, 2, (x + y) % 44 ? '#d8ccb0' : '#b8c8c0');
}

// The kitchen window shows the same dusk as the quay below, with the ferry's mast against it.
function duskWindow(g, rng) {
  fillRound(g, 86, 86, 110, 126, 4, '#3a2416');
  g.save();
  g.beginPath();
  g.rect(94, 94, 94, 110);
  g.clip();
  duskSky(g, 94, 94, 94, 110, rng);
  g.fillStyle = '#2c2440';
  g.fillRect(94, 178, 94, 26);
  line(g, 170, 180, 170, 130, 2, '#1e1420');
  poly(g, [171, 134, 184, 176, 171, 176], 'rgba(220,190,140,0.8)');
  g.restore();
  line(g, 141, 92, 141, 206, 5, '#3a2416');
  line(g, 92, 150, 190, 150, 4, '#3a2416');
  fillRound(g, 80, 208, 122, 10, 2, '#5a3a22');
  fillRound(g, 96, 192, 18, 16, 4, '#5a8a4a');
  oval(g, 105, 190, 12, 8, '#6aa050');
}

function shelf(g) {
  fillRound(g, 170, 290, 210, 12, 2, '#5a3a22');
  const jars = [[180, 256, '#7a9a5a'], [290, 262, '#e8e0c8'], [330, 250, '#a05a3a']];
  for (const [x, y, c] of jars) {
    fillRound(g, x, y, 30, 290 - y, 5, c);
    fillRound(g, x + 4, y - 6, 22, 8, 2, '#6a4a30');
  }
}

function panRail(g) {
  line(g, 480, 120, 670, 120, 4, '#3a2416');
  const pans = [[500, 22], [548, 28], [606, 20], [646, 16]];
  for (const [x, r] of pans) {
    line(g, x, 120, x, 140, 2, '#3a2416');
    oval(g, x, 146 + r, r, r, '#b8643a');
    oval(g, x - r * 0.3, 140 + r, r * 0.35, r * 0.5, 'rgba(255,220,170,0.35)');
  }
}

function ladleHook(g) {
  line(g, 432, 172, 452, 172, 4, '#3a2416');
  line(g, 442, 172, 442, 182, 3, '#c9a24a');
}

function stove(g) {
  poly(g, [700, 230, 880, 230, 860, 120, 720, 120], '#2a2226');
  fillRound(g, 768, 40, 44, 84, 2, '#2a2226');
  fillRound(g, 680, 290, 220, 150, 8, '#1e1a1e');
  fillRound(g, 690, 300, 200, 6, 2, '#3a3438');
  fillRound(g, 726, 356, 128, 60, 8, '#100c10');
}

function door(g) {
  fillRound(g, 930, 200, 86, 250, 6, '#3a2416');
  fillRound(g, 942, 214, 62, 226, 4, '#5a3a22');
  oval(g, 950, 330, 5, 5, '#c9a24a');
}

function table(g) {
  fillRound(g, 300, 400, 230, 22, 4, '#7a5030');
  rimEdge(g, 302, 400, 528, 400, 2, 0.55);
  line(g, 318, 420, 318, 498, 8, '#4a2e1a');
  line(g, 512, 420, 512, 498, 8, '#4a2e1a');
  oval(g, 360, 396, 22, 6, '#e8e0d0');
  oval(g, 460, 396, 22, 6, '#e8e0d0');
  teapot(g, 412, 398);
  for (const cx of [360, 460]) {
    fillRound(g, cx - 7, 382, 14, 12, 3, '#d8d0c0');
    oval(g, cx, 383, 7, 2, '#8a5a30');
  }
}

// Hessa's brown teapot, steam already rising: the one thing in the kitchen nobody misses.
function teapot(g, x, y) {
  oval(g, x, y - 14, 20, 15, '#6a3a22');
  oval(g, x - 6, y - 20, 6, 4, 'rgba(255,210,160,0.35)');
  poly(g, [x + 16, y - 16, x + 32, y - 26, x + 30, y - 22, x + 18, y - 10], '#6a3a22');
  g.beginPath();
  g.arc(x - 21, y - 14, 7, Math.PI * 0.5, Math.PI * 1.5);
  g.lineWidth = 3;
  g.strokeStyle = '#6a3a22';
  g.stroke();
  oval(g, x, y - 29, 8, 3, '#5a2e1a');
  oval(g, x, y - 32, 3, 3, '#5a2e1a');
}

// The steep stair up to Tamsin's loft, behind the kitchen's west wall.
function loftStair(g) {
  g.fillStyle = 'rgba(14,8,6,0.75)';
  g.fillRect(0, 196, 70, 304);
  for (let k = 0; k < 8; k++) {
    const y = 486 - k * 36;
    fillRound(g, 0, y, 62 - k * 3, 10, 2, '#6a4428');
    rimEdge(g, 0, y, 62 - k * 3, y, 1.5, 0.35);
  }
  line(g, 70, 196, 70, 500, 6, '#3a2416');
}
