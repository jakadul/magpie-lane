import { plankWall, floorboards } from '../paint/timber-and-stone.js';
import { poly, fillRound, line, oval, vgrad } from '../paint/brush-kit.js';
import { lightPool } from '../paint/light-pool.js';
import { archWindow } from '../paint/arched-window.js';
import { rimEdge } from '../paint/sunset-rim.js';
import { drawNest, NEST } from '../actors/captain-grey-gull.js';
import { offerToGull } from '../story/gull-trade.js';
import { say } from '../dialogue/dialogue-runner.js';

// TAMSIN'S NET LOFT: up under the roof above the kitchen, nets drying in swags, glass floats catching the last light,
// and Captain Grey on his nest of everything shiny the harbour has lost this week.
export const loft = {
  id: 'loft',
  title: "Tamsin's Net Loft",
  light: { x: 560, y: 150 },
  paint(g, rng) {
    plankWall(g, 0, 40, 1024, 372, rng, '#5a4436', '#2e2220');
    roofTimbers(g);
    archWindow(g, 210, 112, 96, 170, rng, { shaftTo: { x: 300, y: 470, w: 160 } });
    netSwags(g, rng);
    floats(g);
    basketCrate(g);
    floorboards(g, 0, 412, 1024, 88, 520, '#4a3426', '#20150e');
    coiledRope(g, 120, 452);
    coiledRope(g, 880, 462);
    stairDown(g);
  },
  drawLive(g, state, t) {
    const sw = Math.sin(t * 1.3) * 3;
    line(g, 560, 40, 560 + sw, 108, 2, '#2a1a14');
    fillRound(g, 548 + sw, 108, 24, 30, 5, '#2a1a14');
    fillRound(g, 552 + sw, 113, 16, 20, 3, '#ffd27a');
    lightPool(g, 560 + sw, 124, 240, '#ffb45a', 0.42);
    drawNest(g, state, t);
  },
  things(state) {
    const sealIn = state.items.seal.where === 'nest';
    return [
      {
        id: 'gull', kind: 'thing', label: sealIn ? "Captain Grey's nest (Bram's seal!)" : "Captain Grey's nest", verbLabel: 'Reach into the nest',
        rect: [NEST.x - 70, NEST.y - 46, 140, 70], walk: { x: 800, y: 466 },
        look: sealIn ? "A gull on a nest of stolen shine. Bram's anchor seal glints under his feet." : 'Captain Grey, admiring his newest treasure.',
        operate: (s) => say(s, 'tamsin', sealIn ? "Hand in there and you'll come out a finger short. Grey trades, he doesn't give. Shiny for shiny." : 'Leave the old pirate be.'),
        onItem: (s, id) => offerToGull(s, id),
      },
      { id: 'nets', kind: 'thing', label: 'Drying nets', rect: [380, 50, 360, 70], walk: { x: 520, y: 460 }, look: "Herring nets, drying in swags. Tamsin knows every knot by name." },
      {
        id: 'basket', kind: 'thing', label: 'Mending basket', rect: [360, 396, 110, 46], walk: { x: 410, y: 466 },
        look: state.items.thimble.where === 'gull' ? "Tamsin's basket, with a thimble-shaped hollow in the wool." : state.items.thimble.where === 'bag' ? 'Wool and needles. Something silver used to sit on top.' : 'Wool, needles, and a silver thimble on top where Tamsin can reach it.',
      },
      { id: 'hanglamp', kind: 'thing', label: 'Hanging lamp', rect: [540, 100, 40, 44], walk: { x: 560, y: 466 }, look: 'A storm lamp on a chain. Tamsin mends by it and Grey glares at it.' },
      { id: 'floats', kind: 'thing', label: 'Glass floats', rect: [60, 300, 120, 80], walk: { x: 140, y: 462 }, look: 'Green glass floats, each one a little sea in a bottle.' },
      { id: 'loftwindow', kind: 'thing', label: 'Loft window', rect: [210, 112, 96, 170], walk: { x: 260, y: 462 }, look: 'The whole harbour below. The Patience is still at the quay.' },
      { id: 'down', kind: 'exit', label: 'Down to the kitchen →', rect: [962, 180, 62, 300], walk: { x: 950, y: 474 }, to: 'kitchen', entry: 80 },
    ];
  },
};

function roofTimbers(g) {
  poly(g, [0, 40, 300, 40, 0, 190], '#1e1614');
  poly(g, [1024, 40, 724, 40, 1024, 190], '#1e1614');
  line(g, 0, 190, 300, 40, 16, '#3a2618');
  line(g, 1024, 190, 724, 40, 16, '#3a2618');
  rimEdge(g, 4, 182, 296, 40, 2, 0.35);
  line(g, 0, NEST.y + 22, 1024, NEST.y + 22, 18, '#3a2618');
  line(g, 0, NEST.y + 14, 1024, NEST.y + 14, 2, 'rgba(255,180,120,0.3)');
  for (const px of [140, 900]) line(g, px, NEST.y + 30, px, 412, 14, '#33221a');
}

function netSwags(g, rng) {
  for (let k = 0; k < 3; k++) {
    const x0 = 360 + k * 130;
    g.beginPath();
    g.moveTo(x0, 52);
    g.quadraticCurveTo(x0 + 65, 130 + rng() * 20, x0 + 130, 52);
    g.lineWidth = 3;
    g.strokeStyle = 'rgba(200,180,140,0.8)';
    g.stroke();
    for (let i = 1; i < 8; i++) line(g, x0 + i * 16, 54, x0 + i * 16 + 4, 96 + Math.sin(i / 2.5) * 18, 1, 'rgba(200,180,140,0.45)');
    for (let i = 0; i < 4; i++) oval(g, x0 + 20 + i * 30, 58, 5, 3, '#c89a5a');
  }
}

function floats(g) {
  const list = [[90, 330, 22], [140, 350, 18], [110, 370, 16], [160, 318, 14]];
  for (const [x, y, r] of list) {
    oval(g, x, y, r, r, 'rgba(70,150,120,0.85)');
    oval(g, x - r * 0.35, y - r * 0.35, r * 0.3, r * 0.22, 'rgba(220,255,240,0.6)');
    line(g, x - r, y, x + r, y, 1, 'rgba(60,40,30,0.6)');
    line(g, x, y - r, x, y + r, 1, 'rgba(60,40,30,0.6)');
  }
}

function basketCrate(g) {
  fillRound(g, 360, 404, 110, 42, 4, '#6a4a30');
  line(g, 360, 424, 470, 424, 2, 'rgba(20,10,5,0.5)');
  oval(g, 410, 404, 46, 12, '#8a6a40');
  for (let k = 0; k < 6; k++) line(g, 370 + k * 16, 396, 376 + k * 16, 414, 2, 'rgba(60,40,20,0.6)');
  oval(g, 438, 400, 10, 6, '#c8b490');
}

function coiledRope(g, x, y) {
  for (let r = 22; r > 4; r -= 5) {
    g.beginPath();
    g.ellipse(x, y, r, r * 0.32, 0, 0, Math.PI * 2);
    g.lineWidth = 4;
    g.strokeStyle = r % 2 ? '#a08058' : '#8a6a44';
    g.stroke();
  }
}

function stairDown(g) {
  g.fillStyle = vgrad(g, 380, 500, ['#120c0a', '#040202']);
  g.fillRect(966, 380, 58, 120);
  for (let k = 0; k < 4; k++) line(g, 966, 400 + k * 26, 1024, 400 + k * 26, 4, '#3a2618');
  line(g, 962, 200, 962, 500, 6, '#2a1a12');
}
