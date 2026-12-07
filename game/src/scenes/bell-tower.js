import { stoneCourses } from '../paint/timber-and-stone.js';
import { clockFace, gear } from '../paint/clock-faces.js';
import { poly, fillRound, line, oval, vgrad } from '../paint/brush-kit.js';
import { lightPool } from '../paint/light-pool.js';
import { say } from '../dialogue/dialogue-runner.js';
import { openClockCase } from '../story/clock-case.js';
import { drawItemIcon } from '../items/item-icons.js';
import { archWindow } from '../paint/arched-window.js';

// THE BELL TOWER: a spiral stair, the great bell overhead, and the clock case Pim is afraid to talk about.
export const tower = {
  id: 'tower',
  title: 'The Bell Tower',
  light: { x: 800, y: 210 },
  paint(g, rng) {
    stoneCourses(g, 0, 40, 1024, 400, rng, '#3b3e58');
    g.fillStyle = vgrad(g, 40, 440, ['rgba(10,10,30,0.55)', 'rgba(10,10,30,0)']);
    g.fillRect(0, 40, 1024, 400);
    archWindow(g, 836, 96, 104, 196, rng, { shaftTo: { x: 770, y: 470, w: 190 } });
    pigeons(g);
    beams(g);
    slitWindow(g);
    belfry(g);
    stair(g);
    clockCase(g);
    stoneCourses(g, 0, 440, 1024, 60, rng, '#2c2c40');
    lightPool(g, 800, 210, 260, '#ffb860', 0.45);
    fillRound(g, 790, 196, 20, 28, 4, '#ffd890');
  },
  drawLive(g, state, t) {
    const open = !!state.flags.clockOpen;
    const running = state.clock.running;
    const rot = running ? t * 0.8 : 0.2;
    if (!open) {
      fillRound(g, 600, 270, 132, 162, 6, '#5a3820');
      fillRound(g, 612, 282, 108, 138, 4, '#6e4628');
      oval(g, 706, 352, 5, 5, '#c9a24a');
      line(g, 706, 356, 706, 366, 3, '#c9a24a');
    } else {
      fillRound(g, 600, 270, 132, 162, 6, '#1a1210');
      gear(g, 650, 330, 34, 14, rot, '#b08a3a');
      gear(g, 700, 386, 24, 10, -rot * 1.4, '#8a6a2a');
      gear(g, 690, 300, 16, 8, rot * 2, '#c9a24a');
      line(g, 650, 330, 650, 420, 3, '#6a5020');
      fillRound(g, 590, 270, 16, 162, 3, '#6e4628');
      if (state.items.ladle.where === 'clock') {
        g.save();
        g.translate(650, 350);
        g.rotate(-0.5);
        drawItemIcon(g, 'ladle', -20, -56, 40, 112);
        g.restore();
      }
    }
    const swing = running ? Math.sin(t * 2) * 0.06 : 0;
    g.save();
    g.translate(470, 64);
    g.rotate(swing);
    poly(g, [-34, 46, 34, 46, 22, 4, 0, -6, -22, 4], '#a8782a');
    oval(g, 0, 48, 36, 6, '#7a5418');
    g.restore();
  },
  things(state) {
    const open = !!state.flags.clockOpen;
    return [
      { id: 'window', kind: 'thing', label: 'Arrow-slit window', rect: [470, 80, 34, 130], walk: { x: 486, y: 456 }, look: 'The moon over the harbour. Somewhere down there, the ferry waits.' },
      { id: 'harbourview', kind: 'thing', label: 'Tower window', rect: [836, 96, 104, 196], walk: { x: 880, y: 470 }, look: state.flags.lanternLit ? "Saltmarrow below, and Odo's lantern a gold dot on the quay. He'll sail." : 'All of Saltmarrow below, windows lit for supper. The ferry is still at the quay. For now.' },
      { id: 'stair', kind: 'thing', label: 'Spiral stair', rect: [40, 120, 230, 300], walk: { x: 200, y: 470 }, look: 'Up to the bell. Pim says the top is all pigeons and regret.' },
      {
        id: 'bell', kind: 'thing', label: 'The great bell', rect: [420, 40, 100, 80], walk: { x: 470, y: 456 },
        look: state.clock.rung ? 'It has spoken. Nine.' : state.clock.running ? `The bell waits. ${state.clock.actsLeft} more acts and it speaks.` : 'Bronze, older than the town. It only rings when the clock says so.',
      },
      {
        id: 'sill', kind: 'thing', label: 'Pigeons on the sill', rect: [836, 270, 104, 30], walk: { x: 880, y: 466 },
        look: state.memory.pim.some((e) => e.type === 'kept-secret') ? "The pigeons know Pim's secret too, and they're keeping it." : state.memory.pim.some((e) => e.type === 'told-on') ? 'The pigeons have gone quiet. Even they heard Hessa on the stairs.' : 'Two pigeons who have watched Pim nap here every afternoon this week.',
      },
      { id: 'rope', kind: 'thing', label: 'Bell rope', verbLabel: 'Pull the bell rope', rect: [454, 120, 34, 290], walk: { x: 470, y: 462 }, look: 'A long rope with a striped grip.', operate: (s) => say(s, 'pim', "Don't! It only rings on the clock's say-so. Wren would skin us both.") },
      {
        id: 'case', kind: 'thing', label: open ? 'Clock works (open)' : 'Clock case (locked)', verbLabel: open ? 'Look into the works' : 'Try the clock case',
        rect: [596, 262, 140, 176], walk: { x: 640, y: 470 },
        look: open ? 'Brass wheels, and room where a ladle used to be.' : 'Locked. A brass keyhole the shape of a winding key.',
        operate: (s) => say(s, 'mags', open ? (s.items.ladle.where === 'clock' ? "There's Hessa's ladle, wedged in the great wheel." : 'The wheels turn freely now.') : 'Locked tight. Only a winding key opens it.'),
        onItem: (s, id) => { if (id !== 'key') return false; openClockCase(s); return true; },
      },
      { id: 'east', kind: 'exit', label: "To Wren's shop →", rect: [972, 200, 52, 300], walk: { x: 954, y: 474 }, to: 'shop', entry: 110 },
    ];
  },
};

function slitWindow(g) {
  fillRound(g, 472, 80, 30, 130, 14, '#0c0c1c');
  fillRound(g, 478, 88, 18, 116, 9, '#2a3a6a');
  oval(g, 487, 116, 7, 7, '#e8e4ff');
}

function belfry(g) {
  poly(g, [380, 40, 560, 40, 540, 126, 400, 126], '#15131f');
  line(g, 470, 110, 470, 410, 4, '#a08a6a');
  for (let y = 330; y < 372; y += 10) line(g, 470, y, 470, y + 5, 9, y % 20 ? '#c0302a' : '#e8dcc0');
}

function stair(g) {
  for (let i = 8; i >= 0; i--) {
    const x = 300 - i * 30;
    const y = 440 - i * 36;
    poly(g, [x, y + 14, x + 84, y + 14, x + 84, 500, x, 500], `rgba(24,22,40,${0.72 + i * 0.02})`);
    poly(g, [x - 4, y, x + 88, y, x + 84, y + 14, x, y + 14], '#7a7896');
    line(g, x - 4, y, x + 88, y, 2, 'rgba(255,190,140,0.45)');
    line(g, x + 40, y, x + 40, y - 46, 3, '#4a3020');
  }
  line(g, 340, 394, 60, 106, 5, '#6a4428');
  line(g, 340, 392, 60, 104, 1.5, 'rgba(255,190,140,0.5)');
}

function clockCase(g) {
  fillRound(g, 578, 108, 176, 336, 10, '#4a2c18');
  fillRound(g, 590, 120, 152, 140, 8, '#5e3a20');
  clockFace(g, 666, 190, 58, 8, 0, { rim: '#c9a24a' });
}

function beams(g) {
  line(g, 0, 50, 1024, 50, 16, '#2e2018');
  line(g, 0, 58, 1024, 58, 2, 'rgba(255,170,110,0.25)');
  for (const bx of [120, 760]) {
    line(g, bx, 58, bx + 60, 130, 10, '#2e2018');
    line(g, bx + 160, 58, bx + 100, 130, 10, '#2e2018');
  }
}

// Two pigeons on the sill, the only ones in the tower who never take anything.
function pigeons(g) {
  for (const [px, f] of [[858, 1], [910, -1]]) {
    oval(g, px, 292, 11, 8, '#6a6a80');
    oval(g, px + 9 * f, 284, 5, 5, '#7a7a92');
    poly(g, [px + 13 * f, 284, px + 18 * f, 285, px + 13 * f, 286], '#d0a040');
    oval(g, px - 4 * f, 290, 7, 4, '#55556a');
  }
}
