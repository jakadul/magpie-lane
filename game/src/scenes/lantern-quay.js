import { duskSky } from '../paint/sky-wash.js';
import { harbourWater } from '../paint/harbour-water.js';
import { townHill, farIsland } from '../paint/rooftops.js';
import { poly, fillRound, line, vgrad, oval } from '../paint/brush-kit.js';
import { lightPool } from '../paint/light-pool.js';
import { stoneCourses } from '../paint/timber-and-stone.js';
import { lightLantern } from '../story/lantern-oil.js';
import { tryBoarding } from '../story/ferry-boarding.js';

// LANTERN QUAY: the last ferry, a dry lantern, and Odo, who will not sail while anyone is missing anything.
export const quay = {
  id: 'quay',
  title: 'Lantern Quay',
  light: { x: 560, y: 240 },
  paint(g, rng) {
    duskSky(g, 0, 40, 1024, 252, rng);
    farIsland(g, 560, 292, 330, rng);
    harbourWater(g, 0, 292, 1024, 124, rng, 770);
    townHill(g, -20, 470, 412, rng);
    teaHouse(g);
    ferry(g);
    stoneCourses(g, 0, 412, 1024, 88, rng, '#5a4a52');
    g.fillStyle = vgrad(g, 412, 500, ['rgba(255,190,140,0.25)', 'rgba(20,10,30,0.35)']);
    g.fillRect(0, 412, 1024, 88);
    line(g, 0, 413, 1024, 413, 3, '#c79a7a');
    netCrate(g);
    barrels(g);
    lanternPost(g);
  },
  drawLive(g, state, t) {
    const lit = !!state.flags.lanternLit;
    const flick = lit ? 0.85 + Math.sin(t * 9) * 0.05 + Math.sin(t * 23) * 0.03 : 0;
    fillRound(g, 544, 222, 32, 40, 5, '#1d1a22');
    fillRound(g, 548, 228, 24, 30, 3, lit ? '#ffd27a' : '#3a3448');
    poly(g, [540, 222, 580, 222, 560, 208], '#1d1a22');
    if (lit) {
      lightPool(g, 560, 244, 240, '#ffb45a', 0.55 * flick);
      lightPool(g, 560, 400, 120, '#ffb45a', 0.25 * flick);
      for (let i = 0; i < 6; i++) oval(g, 560 + Math.sin(t * 2 + i) * 6, 300 + i * 18, 14 - i, 1.5, 'rgba(255,200,120,0.5)');
    }
  },
  things(state) {
    return [
      { id: 'island', kind: 'thing', label: 'Farrow Isle', rect: [560, 246, 330, 46], walk: { x: 700, y: 452 }, look: 'Farrow Isle. The letter in my satchel is addressed there, and it has to arrive tonight.' },
      { id: 'ferry', kind: 'thing', label: 'The ferry Patience', rect: [640, 120, 350, 230], walk: { x: 800, y: 456 }, look: 'The Patience. Last boat of the evening, sails at the ninth bell.' },
      { id: 'crate', kind: 'thing', label: 'Net crate', rect: [150, 404, 100, 48], walk: { x: 200, y: 470 }, look: 'A crate of nets that smell of yesterday.' },
      {
        id: 'lantern', kind: 'thing', label: state.flags.lanternLit ? 'Quay lantern (lit)' : 'Quay lantern (dry)', rect: [532, 204, 56, 66], walk: { x: 560, y: 462 },
        look: state.flags.lanternLit ? 'Burning bright over the water.' : "Dry as a biscuit. Odo won't sail in the dark.",
        onItem: (s, id) => { if (id !== 'oil') return false; lightLantern(s); return true; },
      },
      { id: 'plank', kind: 'thing', label: 'Gangplank', verbLabel: 'Board the ferry', rect: [672, 346, 66, 92], walk: { x: 700, y: 452 }, look: 'Up the gangplank, if Odo allows it.', operate: (s) => tryBoarding(s) },
      { id: 'door', kind: 'exit', label: 'Tea kitchen door', rect: [364, 312, 62, 92], walk: { x: 396, y: 452 }, to: 'kitchen', entry: 880 },
      { id: 'west', kind: 'exit', label: "← Wren's clock shop", rect: [0, 300, 64, 200], walk: { x: 70, y: 474 }, to: 'shop', entry: 880 },
    ];
  },
};

function teaHouse(g) {
  poly(g, [330, 412, 330, 286, 396, 236, 462, 286, 462, 412], '#3a2a3a');
  poly(g, [322, 290, 396, 230, 470, 290, 462, 294, 396, 242, 330, 294], '#22182a');
  fillRound(g, 366, 316, 58, 92, 26, '#2a1c14');
  fillRound(g, 372, 322, 46, 86, 22, '#ffb860');
  lightPool(g, 396, 370, 90, '#ffa850', 0.45);
  fillRound(g, 360, 296, 72, 18, 3, '#6a4428');
  g.fillStyle = '#ffe2b0';
  g.font = 'bold 13px Georgia, serif';
  g.textAlign = 'center';
  g.fillText('TEA', 396, 310);
}

function ferry(g) {
  line(g, 900, 350, 900, 110, 6, '#2a1a16');
  poly(g, [904, 130, 980, 300, 904, 300], '#c9b48a');
  poly(g, [904, 130, 940, 300, 904, 300], '#a8936c');
  poly(g, [636, 344, 1000, 344, 976, 414, 664, 414], '#5a2a24');
  poly(g, [636, 344, 1000, 344, 996, 356, 640, 356], '#8a4a32');
  fillRound(g, 712, 292, 130, 54, 6, '#4a2c26');
  fillRound(g, 728, 304, 30, 20, 3, '#ffc26a');
  fillRound(g, 790, 304, 30, 20, 3, '#ffc26a');
  g.fillStyle = '#e8c890';
  g.font = 'bold 15px Georgia, serif';
  g.textAlign = 'left';
  g.fillText('PATIENCE', 820, 390);
  poly(g, [686, 350, 728, 350, 732, 438, 676, 438], '#7a5a3a');
  for (let y = 360; y < 436; y += 12) line(g, 682, y, 730, y, 2, 'rgba(30,15,10,0.5)');
}

function netCrate(g) {
  fillRound(g, 150, 404, 100, 48, 4, '#6a4a30');
  line(g, 150, 428, 250, 428, 2, 'rgba(20,10,5,0.5)');
  for (let x = 156; x < 250; x += 10) line(g, x, 404, x + 6, 440, 1, 'rgba(200,190,160,0.45)');
}

function barrels(g) {
  for (const [x, y] of [[40, 400], [90, 410]]) {
    fillRound(g, x, y, 40, 56, 10, '#4c3424');
    line(g, x + 2, y + 14, x + 38, y + 14, 3, '#2a1c14');
    line(g, x + 2, y + 42, x + 38, y + 42, 3, '#2a1c14');
  }
}

function lanternPost(g) {
  line(g, 560, 456, 560, 262, 8, '#1d1a22');
  oval(g, 560, 458, 16, 5, '#1d1a22');
  line(g, 560, 268, 560, 260, 4, '#1d1a22');
}
