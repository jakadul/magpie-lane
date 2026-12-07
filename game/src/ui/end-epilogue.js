import { W, H } from '../core/layout.js';
import { FOLK_IDS, TOWNSFOLK } from '../actors/townsfolk.js';
import { drawPortrait } from '../actors/portrait.js';
import { drawMags } from '../actors/mags-the-magpie.js';
import { epilogueLine } from '../story/epilogue-lines.js';
import { trustOf, trustWord } from '../memory/trust-from-memory.js';
import { backdropFor } from '../paint/backdrop-cache.js';
import { sceneOf } from '../scenes/scene-registry.js';
import { font, SERIF, wrapLines, shadowText } from './text-kit.js';
import { fillRound, vgrad } from '../paint/brush-kit.js';

// The end of the evening: the quay at the ninth bell (Mags on deck, or left on the stones), the one cause,
// a grade, which of the five endings this was, and six people remembering Mags in their own words.
const LIFT = 120;

export function drawEpilogue(g, state, t) {
  const e = state.end;
  g.fillStyle = '#120c1a';
  g.fillRect(0, 0, W, H);
  g.save();
  g.translate(0, -LIFT);
  g.drawImage(backdropFor('quay', state.seed), 0, 0);
  sceneOf('quay').drawLive(g, state, t);
  if (e.won) drawMags(g, 800, 346, 0.62, -1, 0, t, false);
  else drawMags(g, 470, 474, 0.95, 1, 0, t, false);
  g.restore();
  g.fillStyle = vgrad(g, 150, 300, ['rgba(18,12,26,0)', 'rgba(18,12,26,0.97)']);
  g.fillRect(0, 150, W, 150);
  g.fillStyle = '#120c1a';
  g.fillRect(0, 300, W, H - 300);
  g.fillStyle = vgrad(g, 0, 130, ['rgba(18,12,26,0.85)', 'rgba(18,12,26,0)']);
  g.fillRect(0, 0, W, 130);
  g.textAlign = 'center';
  g.font = font(15, 'bold');
  shadowText(g, e.won ? 'THE NINTH BELL · YOU MADE THE FERRY' : 'THE NINTH BELL · YOU MISSED THE FERRY', 512, 30, e.won ? '#8fe0b0' : '#ff9a70');
  g.font = font(34, 'bold', SERIF);
  shadowText(g, e.title, 512, 68, '#f4e6c8');
  g.font = font(17, 'italic', SERIF);
  shadowText(g, e.cause, 512, 96, '#f0e0c8');
  const stats = `ENDING ${e.ending} OF ${e.of}   ·   ${e.grade}   ·   ACTS ${e.acts}   ·   GAPS LEFT ${e.gapsLeft}`;
  g.font = font(16, 'bold');
  const sw = g.measureText(stats).width + 40;
  fillRound(g, 512 - sw / 2, 228, sw, 32, 16, e.won ? '#1e5a40' : '#7a2418');
  g.fillStyle = '#fff6e6';
  g.fillText(stats, 512, 250);
  g.textAlign = 'left';
  g.font = font(13, 'bold');
  g.fillStyle = '#ffb88a';
  g.fillText('WHAT SALTMARROW REMEMBERS', 40, 284);
  FOLK_IDS.forEach((who, i) => card(g, state, who, 24 + (i % 3) * 330, 292 + Math.floor(i / 3) * 102, t));
  timeline(g, state);
  g.textAlign = 'center';
  g.font = font(13, 'bold');
  g.fillStyle = 'rgba(244,230,200,0.7)';
  g.fillText('Click to live the evening again', 512, 630);
}

function card(g, state, who, x, y, t) {
  fillRound(g, x, y, 316, 94, 10, 'rgba(255,240,220,0.08)');
  g.lineWidth = 2;
  g.strokeStyle = TOWNSFOLK[who].color;
  g.stroke();
  drawPortrait(g, who, x + 36, y + 47, 26, state, t);
  g.textAlign = 'left';
  g.font = font(13, 'bold');
  g.fillStyle = TOWNSFOLK[who].color;
  g.fillText(TOWNSFOLK[who].name.toUpperCase(), x + 72, y + 20);
  const tw = g.measureText(TOWNSFOLK[who].name.toUpperCase()).width;
  g.font = font(11, 'bold');
  g.fillStyle = '#cfc4dc';
  g.fillText(`· ${trustWord(trustOf(state, who))}`, x + 78 + tw, y + 20);
  g.font = font(14, 'italic', SERIF);
  g.fillStyle = '#f4e6c8';
  wrapLines(g, `“${epilogueLine(state, who)}”`, 232).slice(0, 4).forEach((l, i) => g.fillText(l, x + 72, y + 40 + i * 17));
}

function timeline(g, state) {
  const acts = state.acts.slice(-14);
  if (!acts.length) return;
  g.font = font(13, 'bold');
  g.fillStyle = '#ffb88a';
  g.textAlign = 'left';
  g.fillText('THE EVENING, ACT BY ACT', 40, 508);
  let x = 40;
  let y = 516;
  acts.forEach((a, i) => {
    const text = `${state.acts.length - acts.length + i + 1}. ${a.label}`;
    g.font = font(11, 'bold');
    const w = g.measureText(text).width + 14;
    if (x + w > 1000) { x = 40; y += 26; }
    const bad = a.kind === 'take';
    fillRound(g, x, y, w, 22, 11, bad ? 'rgba(160,50,30,0.85)' : 'rgba(40,90,70,0.85)');
    g.fillStyle = '#fff6e6';
    g.fillText(text, x + 7, y + 15);
    x += w + 6;
  });
}
