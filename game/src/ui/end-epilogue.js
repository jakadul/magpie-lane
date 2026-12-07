import { W, H } from '../core/layout.js';
import { FOLK_IDS, TOWNSFOLK } from '../actors/townsfolk.js';
import { drawPortrait } from '../actors/portrait.js';
import { epilogueLine } from '../story/epilogue-lines.js';
import { trustOf, trustWord } from '../memory/trust-from-memory.js';
import { backdropFor } from '../paint/backdrop-cache.js';
import { font, SERIF, wrapLines } from './text-kit.js';
import { fillRound } from '../paint/brush-kit.js';

// The end of the evening: the outcome, its one cause, a grade, and four people remembering Mags in their own words.
export function drawEpilogue(g, state, t) {
  const e = state.end;
  g.drawImage(backdropFor('quay', state.seed), 0, 0);
  g.fillStyle = 'rgba(14,8,22,0.8)';
  g.fillRect(0, 0, W, H);
  g.textAlign = 'center';
  g.font = font(15, 'bold');
  g.fillStyle = e.won ? '#8fe0b0' : '#ff9a70';
  g.fillText(e.won ? 'THE NINTH BELL · YOU MADE THE FERRY' : 'THE NINTH BELL · YOU MISSED THE FERRY', 512, 44);
  g.font = font(34, 'bold', SERIF);
  g.fillStyle = '#f4e6c8';
  g.fillText(e.title, 512, 84);
  g.font = font(17, 'italic', SERIF);
  g.fillStyle = '#e8d8c0';
  g.fillText(e.cause, 512, 112);
  const stats = `${e.grade}   ·   ACTS ${e.acts}   ·   GAPS LEFT ${e.gapsLeft}`;
  g.font = font(16, 'bold');
  const sw = g.measureText(stats).width + 40;
  fillRound(g, 512 - sw / 2, 126, sw, 32, 16, e.won ? '#1e5a40' : '#7a2418');
  g.fillStyle = '#fff6e6';
  g.fillText(stats, 512, 148);
  g.textAlign = 'left';
  g.font = font(13, 'bold');
  g.fillStyle = '#ffb88a';
  g.fillText('WHAT SALTMARROW REMEMBERS', 40, 190);
  FOLK_IDS.forEach((who, i) => card(g, state, who, 40 + (i % 2) * 478, 202 + Math.floor(i / 2) * 124, t));
  timeline(g, state);
  g.textAlign = 'center';
  g.font = font(13, 'bold');
  g.fillStyle = 'rgba(244,230,200,0.7)';
  g.fillText('Click to live the evening again', 512, 628);
}

function card(g, state, who, x, y, t) {
  fillRound(g, x, y, 466, 112, 10, 'rgba(255,240,220,0.08)');
  g.lineWidth = 2;
  g.strokeStyle = TOWNSFOLK[who].color;
  g.stroke();
  drawPortrait(g, who, x + 48, y + 52, 34, state, t);
  g.textAlign = 'left';
  g.font = font(15, 'bold');
  g.fillStyle = TOWNSFOLK[who].color;
  g.fillText(`${TOWNSFOLK[who].name.toUpperCase()} ${TOWNSFOLK[who].title.toUpperCase()}`, x + 96, y + 26);
  g.font = font(12, 'bold');
  g.fillStyle = '#cfc4dc';
  g.fillText(trustWord(trustOf(state, who)), x + 96, y + 44);
  g.font = font(16, 'italic', SERIF);
  g.fillStyle = '#f4e6c8';
  wrapLines(g, `“${epilogueLine(state, who)}”`, 350).slice(0, 3).forEach((l, i) => g.fillText(l, x + 96, y + 68 + i * 19));
}

function timeline(g, state) {
  const acts = state.acts.slice(-9);
  g.font = font(13, 'bold');
  g.fillStyle = '#ffb88a';
  g.textAlign = 'left';
  g.fillText('THE EVENING, ACT BY ACT', 40, 474);
  let x = 40;
  let y = 488;
  acts.forEach((a, i) => {
    const text = `${state.acts.length - acts.length + i + 1}. ${a.label}`;
    g.font = font(13, 'bold');
    const w = g.measureText(text).width + 18;
    if (x + w > 990) { x = 40; y += 32; }
    const bad = a.kind === 'take';
    fillRound(g, x, y, w, 26, 13, bad ? 'rgba(160,50,30,0.85)' : 'rgba(40,90,70,0.85)');
    g.fillStyle = '#fff6e6';
    g.fillText(text, x + 9, y + 18);
    x += w + 8;
  });
}
