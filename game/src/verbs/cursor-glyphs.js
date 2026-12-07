import { oval, poly, line, fillRound } from '../paint/brush-kit.js';
import { drawItemIcon } from '../items/item-icons.js';

// The cursor changes shape to say what answers back: a claw takes, a speech bubble talks, an eye looks,
// a cog operates, an arrow leaves, and a held object shows itself.
export function drawCursor(g, state, intent) {
  const { x, y } = state.mouse;
  g.save();
  g.translate(x, y);
  const k = intent.kind;
  if (state.selected && k !== 'point' && k !== 'pick') {
    fillRound(g, -4, -4, 40, 40, 10, 'rgba(20,12,24,0.75)');
    drawItemIcon(g, state.selected, 0, 0, 32, 32);
  } else if (k === 'take') claw(g);
  else if (k === 'talk') bubble(g);
  else if (k === 'look') eye(g);
  else if (k === 'operate') cog(g);
  else if (k === 'exit') exitArrow(g);
  else arrow(g, k === 'walk');
  g.restore();
}

// The same glyphs, small, inside hotspot labels: the label says what a click will do before you hover.
const GLYPH_CENTRE = { take: [0, 10], talk: [13, 10], look: [12, 10], operate: [12, 12], exit: [12, 10] };

export function drawVerbGlyph(g, verb, x, y, scale = 0.5) {
  const [cx, cy] = GLYPH_CENTRE[verb] || [8, 12];
  g.save();
  g.translate(x, y);
  g.scale(scale, scale);
  g.translate(-cx, -cy);
  if (verb === 'take') claw(g);
  else if (verb === 'talk') bubble(g);
  else if (verb === 'look') eye(g);
  else if (verb === 'operate') cog(g);
  else if (verb === 'exit') exitArrow(g);
  else arrow(g, false);
  g.restore();
}

function outline(g) {
  g.lineWidth = 2;
  g.strokeStyle = '#1a1020';
  g.stroke();
}

function arrow(g, walking) {
  g.beginPath();
  g.moveTo(0, 0); g.lineTo(0, 22); g.lineTo(6, 16); g.lineTo(11, 26); g.lineTo(15, 24); g.lineTo(10, 14); g.lineTo(18, 14);
  g.closePath();
  g.fillStyle = walking ? '#f4e6c8' : '#ffffff';
  g.fill();
  outline(g);
}

function claw(g) {
  for (const [dx, a] of [[-8, -0.4], [0, 0], [8, 0.4]]) {
    g.save();
    g.translate(dx, 0);
    g.rotate(a);
    poly(g, [-3, 14, 3, 14, 1, -2, 0, -6, -1, -2], '#ffd27a');
    g.restore();
  }
  oval(g, 0, 18, 11, 8, '#ffd27a');
  g.beginPath(); g.ellipse(0, 18, 11, 8, 0, 0, Math.PI * 2); outline(g);
}

function bubble(g) {
  fillRound(g, -2, -2, 30, 22, 8, '#f4e6c8');
  outline(g);
  poly(g, [4, 18, 10, 18, 2, 28], '#f4e6c8');
  for (let i = 0; i < 3; i++) oval(g, 7 + i * 7, 9, 2, 2, '#1a1020');
}

function eye(g) {
  g.beginPath();
  g.ellipse(12, 10, 15, 9, 0, 0, Math.PI * 2);
  g.fillStyle = '#f4e6c8';
  g.fill();
  outline(g);
  oval(g, 12, 10, 5, 5, '#2b8a9a');
  oval(g, 12, 10, 2, 2, '#1a1020');
}

function cog(g) {
  g.beginPath();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const r = i % 2 ? 9 : 13;
    g.lineTo(12 + Math.cos(a) * r, 12 + Math.sin(a) * r);
  }
  g.closePath();
  g.fillStyle = '#e0b84a';
  g.fill();
  outline(g);
  oval(g, 12, 12, 4, 4, '#1a1020');
}

function exitArrow(g) {
  poly(g, [0, 4, 16, 4, 16, -4, 30, 10, 16, 24, 16, 16, 0, 16], '#8fe0b0');
  g.beginPath(); g.moveTo(0, 4); g.lineTo(16, 4); g.lineTo(16, -4); g.lineTo(30, 10); g.lineTo(16, 24); g.lineTo(16, 16); g.lineTo(0, 16); g.closePath();
  outline(g);
  line(g, 0, 0, 0, 0, 1, '#000');
}
