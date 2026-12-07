import { plankWall, floorboards } from '../paint/timber-and-stone.js';
import { poly, fillRound, line, oval } from '../paint/brush-kit.js';
import { lightPool } from '../paint/light-pool.js';
import { duskSky } from '../paint/sky-wash.js';
import { rimEdge } from '../paint/sunset-rim.js';
import { say } from '../dialogue/dialogue-runner.js';
import { sealLetter } from '../story/letter-seal.js';

// THE HARBOUR OFFICE: Bram's tide book, a chart of every rock in the bay, and an empty patch of desk
// where the harbour seal should be. No letter crosses to Farrow Isle without it.
export const office = {
  id: 'office',
  title: 'The Harbour Office',
  light: { x: 560, y: 320 },
  paint(g, rng) {
    plankWall(g, 0, 40, 1024, 372, rng, '#3a4a5e', '#1e2634');
    wainscot(g);
    harbourChart(g, rng);
    mastWindow(g, rng);
    shelf(g);
    barometer(g, 680, 150);
    floorboards(g, 0, 412, 1024, 88, 500, '#4a3426', '#1e140e');
    desk(g);
    ledgerStack(g);
  },
  drawLive(g, state, t) {
    const f = 0.9 + Math.sin(t * 7) * 0.04;
    fillRound(g, 552, 316, 16, 22, 3, '#2a2018');
    oval(g, 560, 310, 4, 7 * f, '#ffd27a');
    lightPool(g, 560, 320, 250, '#ffbe6a', 0.5 * f);
    if (state.flags.letterSealed) {
      fillRound(g, 492, 360, 50, 30, 2, '#efe2c4');
      oval(g, 517, 375, 8, 8, '#b8402e');
    }
  },
  things(state) {
    return [
      { id: 'chart', kind: 'thing', label: 'Chart of the bay', rect: [300, 76, 280, 180], walk: { x: 440, y: 460 }, look: "Every rock between here and Farrow Isle, inked in Bram's hand. The ferry lane is a dotted line in red." },
      { id: 'officewindow', kind: 'thing', label: 'Harbour window', rect: [780, 90, 140, 160], walk: { x: 840, y: 460 }, look: 'Masts against the dusk. The Patience is the one with the lamp still dark.' },
      {
        id: 'postledger', kind: 'thing', label: 'Post ledgers', rect: [376, 348, 74, 32], walk: { x: 420, y: 466 },
        look: state.flags.letterSealed ? "Bram has written my letter in: 'One. Sealed. For Farrow Isle.'" : 'Every letter that crossed this year, in Bram\'s square hand. Nothing since Monday.',
      },
      { id: 'umbrellas', kind: 'thing', label: 'Umbrella stand', rect: [66, 330, 66, 82], walk: { x: 110, y: 466 }, look: 'Umbrellas nobody came back for. Bram keeps them anyway. He hates a gap as much as Odo does.' },
      { id: 'baro', kind: 'thing', label: 'Barometer', rect: [652, 120, 56, 64], walk: { x: 680, y: 460 }, look: 'Fair, says the needle. Fair enough for one last crossing.' },
      {
        id: 'stamppad', kind: 'thing', label: 'Stamp pad', verbLabel: 'Use the stamp pad', rect: [560, 360, 48, 24], walk: { x: 600, y: 470 },
        look: 'Red wax and a stamp pad. Useless without the seal.',
        operate: (s) => say(s, 'bram', s.flags.letterSealed ? 'Your letter has its anchor. Off you go.' : 'Hands off my pad. Without the seal it is just a red smudge.'),
        onItem: (s, id) => {
          if (id !== 'letter') return false;
          if (s.items.seal.where !== 'home') { say(s, 'bram', 'Seal it with what? My thumb? Find my seal first.'); return true; }
          if (!sealLetter(s)) say(s, 'bram', 'Already sealed. Anchor and all.');
          else say(s, 'bram', 'There. Anchor in the wax. Safe crossing.');
          return true;
        },
      },
      { id: 'toquay', kind: 'exit', label: 'Out to the quay →', rect: [962, 180, 62, 300], walk: { x: 950, y: 474 }, to: 'quay', entry: 292 },
    ];
  },
};

function wainscot(g) {
  g.fillStyle = 'rgba(20,14,10,0.35)';
  g.fillRect(0, 300, 1024, 112);
  line(g, 0, 300, 1024, 300, 5, '#5a4030');
  rimEdge(g, 0, 298, 1024, 298, 1.5, 0.3);
}

function harbourChart(g, rng) {
  fillRound(g, 300, 76, 280, 180, 4, '#e6d6b0');
  g.fillStyle = 'rgba(120,90,50,0.18)';
  for (let i = 0; i < 30; i++) g.fillRect(300 + rng() * 270, 80 + rng() * 170, 6, 3);
  g.beginPath();
  g.moveTo(310, 240);
  g.bezierCurveTo(360, 200, 340, 140, 400, 120);
  g.bezierCurveTo(440, 106, 430, 90, 470, 88);
  g.lineWidth = 2;
  g.strokeStyle = '#5a4a3a';
  g.stroke();
  oval(g, 520, 190, 34, 18, 'rgba(90,110,80,0.5)');
  g.strokeStyle = '#5a4a3a';
  g.beginPath();
  g.ellipse(520, 190, 34, 18, 0, 0, Math.PI * 2);
  g.stroke();
  g.setLineDash([5, 5]);
  line(g, 360, 214, 512, 196, 2, '#b8402e');
  g.setLineDash([]);
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2;
    line(g, 340, 110, 340 + Math.cos(a) * (k % 2 ? 10 : 20), 110 + Math.sin(a) * (k % 2 ? 10 : 20), 2, '#7a5a3a');
  }
  g.fillStyle = '#5a4a3a';
  g.font = 'italic 12px Georgia, serif';
  g.textAlign = 'center';
  g.fillText('Farrow Isle', 520, 220);
  g.fillText('Saltmarrow', 352, 252);
  line(g, 300, 76, 580, 76, 4, '#6a4a2a');
  line(g, 300, 256, 580, 256, 4, '#6a4a2a');
}

function mastWindow(g, rng) {
  fillRound(g, 774, 84, 152, 172, 4, '#2a1c14');
  g.save();
  g.beginPath();
  g.rect(782, 92, 136, 156);
  g.clip();
  duskSky(g, 782, 92, 136, 156, rng);
  g.fillStyle = '#2c2440';
  g.fillRect(782, 210, 136, 40);
  for (const [mx, mh] of [[810, 90], [850, 120], [892, 70]]) {
    line(g, mx, 214, mx, 214 - mh, 2, '#1e1420');
    line(g, mx, 214 - mh * 0.7, mx + 18, 214 - mh * 0.4, 1, '#1e1420');
  }
  g.restore();
  line(g, 850, 88, 850, 252, 5, '#2a1c14');
  line(g, 778, 170, 922, 170, 5, '#2a1c14');
  fillRound(g, 766, 252, 168, 10, 2, '#4a3428');
}

function shelf(g) {
  fillRound(g, 150, 274, 200, 12, 2, '#5a3a22');
  const spines = [[156, '#7a2a2a'], [172, '#2a5a4a'], [186, '#6a5a2a'], [286, '#4a3a6a'], [302, '#7a4a2a'], [318, '#2a3a5a']];
  for (const [x, c] of spines) fillRound(g, x, 232, 14, 42, 2, c);
  fillRound(g, 150, 150, 200, 12, 2, '#5a3a22');
  for (let k = 0; k < 5; k++) fillRound(g, 164 + k * 34, 118, 26, 32, 3, k % 2 ? '#6a5a40' : '#4a4a5a');
}

function barometer(g, x, y) {
  oval(g, x, y, 26, 26, '#6a4a2a');
  oval(g, x, y, 20, 20, '#efe6cf');
  line(g, x, y, x + 10, y - 12, 2, '#1a1020');
  oval(g, x, y, 3, 3, '#c9a24a');
}

function desk(g) {
  fillRound(g, 360, 384, 300, 24, 4, '#6a4428');
  rimEdge(g, 362, 384, 658, 384, 2, 0.5);
  fillRound(g, 372, 408, 80, 92, 3, '#5a3820');
  fillRound(g, 570, 408, 80, 92, 3, '#5a3820');
  oval(g, 412, 446, 4, 4, '#c9a24a');
  oval(g, 610, 446, 4, 4, '#c9a24a');
  fillRound(g, 560, 368, 48, 16, 2, '#3a2a2a');
  fillRound(g, 566, 371, 36, 10, 2, '#9a2a2a');
  oval(g, 630, 376, 9, 7, '#1a1a2a');
  line(g, 630, 370, 640, 340, 2, '#e8e0d0');
}

function ledgerStack(g) {
  for (let k = 0; k < 3; k++) fillRound(g, 380 + k * 4, 372 - k * 8, 60, 10, 2, k % 2 ? '#3a2a4a' : '#5a2a2a');
  poly(g, [70, 412, 80, 340, 120, 336, 128, 412], '#3a3040');
  line(g, 70, 412, 128, 412, 3, '#2a2030');
  oval(g, 99, 334, 26, 8, '#4a4050');
}
