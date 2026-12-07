import { TALK } from '../core/layout.js';
import { choicesShowing } from '../dialogue/dialogue-runner.js';
import { nameOf, TOWNSFOLK, MAGS } from '../actors/townsfolk.js';
import { drawPortrait } from '../actors/portrait.js';
import { objectiveLine } from '../story/objective-line.js';
import { memoriesOf } from '../memory/npc-memory.js';
import { memoryShort } from '../memory/memory-lines.js';
import { font, SERIF, wrapLines } from './text-kit.js';
import { fillRound, vgrad } from '../paint/brush-kit.js';

// While someone speaks, their words hang over the scene in a parchment speech panel with their face and
// what they remember about Mags; the band under the scene keeps Mags's own thought about what comes next.
export const SPEECH = { x: 112, y: 48, w: 800, face: 34, lineH: 25 };

export function speechRect(g, state) {
  const d = state.dialogue;
  if (!d) return null;
  // With the who-remembers panel folded out on the left, the speech panel moves over to clear it.
  const shift = state.mode === 'play' && state.showMemory ? 190 : 0;
  const w = shift ? SPEECH.w - shift + 100 : SPEECH.w;
  g.font = font(20, '', SERIF);
  const lines = wrapLines(g, `“${d.lines[d.i]}”`, w - 160).slice(0, 4);
  const h = Math.max(96, 46 + lines.length * SPEECH.lineH + 14);
  return { x: SPEECH.x + shift, y: SPEECH.y, w, h, lines };
}

export function drawDialogueBox(g, state, t) {
  g.fillStyle = vgrad(g, TALK.y, TALK.y + TALK.h, ['#2a1f33', '#1d1626']);
  g.fillRect(TALK.x, TALK.y, TALK.w, TALK.h);
  const d = state.dialogue;
  drawPortrait(g, 'mags', 38, TALK.y + 31, 24, state, t);
  g.textAlign = 'left';
  g.font = font(13, 'bold');
  g.fillStyle = '#8fd6e2';
  g.fillText('MAGS THINKS', 74, TALK.y + 22);
  g.font = font(17, 'italic', SERIF);
  g.fillStyle = '#d8cce6';
  g.fillText(objectiveLine(state), 74, TALK.y + 46);
  if (!d) return;
  drawSpeech(g, state, t, speechRect(g, state));
  if (choicesShowing(d)) drawChoiceChips(g, state);
}

function drawSpeech(g, state, t, r) {
  const d = state.dialogue;
  const who = d.speaker;
  const color = who === 'mags' ? MAGS.color : TOWNSFOLK[who].color;
  g.save();
  g.shadowColor = 'rgba(10,6,18,0.55)';
  g.shadowBlur = 14;
  g.shadowOffsetY = 4;
  fillRound(g, r.x, r.y, r.w, r.h, 14, '#f6ead2');
  g.restore();
  fillRound(g, r.x, r.y, r.w, r.h, 14, '#f6ead2');
  g.lineWidth = 3;
  g.strokeStyle = color;
  g.stroke();
  const cx = r.x + 16 + SPEECH.face;
  const cy = r.y + 14 + SPEECH.face;
  drawPortrait(g, who, cx, cy, SPEECH.face, state, t);
  g.beginPath();
  g.arc(cx, cy, SPEECH.face, 0, Math.PI * 2);
  g.lineWidth = 3;
  g.strokeStyle = color;
  g.stroke();
  const tx = r.x + 32 + SPEECH.face * 2;
  g.textAlign = 'left';
  g.font = font(15, 'bold');
  g.fillStyle = shade(color);
  const title = who === 'mags' ? '' : ` ${TOWNSFOLK[who].title}`;
  const nameLine = `${nameOf(who).toUpperCase()}${title.toUpperCase()}`;
  g.fillText(nameLine, tx, r.y + 28);
  const nameEnd = tx + g.measureText(nameLine).width;
  if (who !== 'mags') drawRemembersChip(g, state, who, color, nameEnd + 14, r.y + 11, r.x + r.w - 14);
  g.font = font(20, '', SERIF);
  g.fillStyle = '#2a1f33';
  r.lines.forEach((l, i) => g.fillText(l, tx, r.y + 58 + i * SPEECH.lineH));
  if (!choicesShowing(d)) {
    g.font = font(13, 'bold');
    g.fillStyle = 'rgba(42,31,51,0.55)';
    g.textAlign = 'right';
    g.fillText('click ▸', r.x + r.w - 16, r.y + r.h - 12);
  }
}

// Townsfolk colours are bright for a dark band; on parchment the name needs the same hue, darker.
function shade(hex) {
  const n = parseInt(hex.slice(1), 16);
  const k = 0.55;
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * k));
  return `rgb(${c.join(',')})`;
}

// While someone speaks, a chip beside their name says what they remember about Mags right now.
function drawRemembersChip(g, state, who, color, x, y, maxX) {
  const e = [...memoriesOf(state, who)].reverse().find((m) => m.type !== 'met' && memoryShort(m));
  if (!e) return;
  let text = `${nameOf(who).toUpperCase()} REMEMBERS: ${memoryShort(e)}`;
  g.font = font(14, 'bold');
  while (g.measureText(text).width + 36 > maxX - x && text.length > 20) text = `${text.slice(0, -2).trimEnd()}…`;
  const w = g.measureText(text).width + 36;
  fillRound(g, x, y, w, 26, 13, '#2a1f33');
  g.lineWidth = 1.5;
  g.strokeStyle = color;
  g.stroke();
  g.beginPath();
  g.arc(x + 13, y + 13, 5, 0, Math.PI * 2);
  g.fillStyle = color;
  g.fill();
  g.fillStyle = '#f4e6c8';
  g.textAlign = 'left';
  g.fillText(text, x + 26, y + 18);
}

export function choiceChipRects(g, state) {
  const d = state.dialogue;
  if (!choicesShowing(d)) return [];
  g.font = font(14, 'bold');
  const rects = [];
  let x = 14;
  for (let i = 0; i < d.choices.length; i++) {
    const text = `${i + 1}  ${d.choices[i].label}`;
    const note = d.choices[i].note || '';
    g.font = font(14, 'bold');
    let w = g.measureText(text).width + 26;
    if (note) {
      g.font = font(12, 'italic');
      w += g.measureText(`· ${note}`).width + 8;
    }
    rects.push({ x, y: TALK.y - 38, w, h: 30, text, note, i });
    x += w + 8;
  }
  return rects;
}

function drawChoiceChips(g, state) {
  const hover = state.mouse;
  for (const r of choiceChipRects(g, state)) {
    const on = hover.x >= r.x && hover.x < r.x + r.w && hover.y >= r.y && hover.y < r.y + r.h;
    fillRound(g, r.x, r.y, r.w, r.h, 15, on ? '#f4d27a' : 'rgba(36,26,46,0.94)');
    g.lineWidth = 2;
    g.strokeStyle = '#c9a24a';
    g.stroke();
    g.fillStyle = on ? '#1a1020' : '#f4e6c8';
    g.textAlign = 'left';
    g.font = font(14, 'bold');
    g.fillText(r.text, r.x + 13, r.y + 20);
    if (r.note) {
      const tw = g.measureText(r.text).width;
      g.font = font(12, 'italic');
      g.fillStyle = on ? '#6a2a1a' : '#ffb88a';
      g.fillText(`· ${r.note}`, r.x + 21 + tw, r.y + 20);
    }
  }
}
