import { TALK } from '../core/layout.js';
import { choicesShowing } from '../dialogue/dialogue-runner.js';
import { nameOf, TOWNSFOLK, MAGS } from '../actors/townsfolk.js';
import { drawPortrait } from '../actors/portrait.js';
import { objectiveLine } from '../story/objective-line.js';
import { memoriesOf } from '../memory/npc-memory.js';
import { memoryShort } from '../memory/memory-lines.js';
import { font, SERIF, wrapLines } from './text-kit.js';
import { fillRound, vgrad } from '../paint/brush-kit.js';

// The speech band under the scene: who speaks, their face, their line. Choices rise above it as chips.
export function drawDialogueBox(g, state, t) {
  g.fillStyle = vgrad(g, TALK.y, TALK.y + TALK.h, ['#2a1f33', '#1d1626']);
  g.fillRect(TALK.x, TALK.y, TALK.w, TALK.h);
  const d = state.dialogue;
  if (!d) {
    drawPortrait(g, 'mags', 38, TALK.y + 31, 24, state, t);
    g.textAlign = 'left';
    g.font = font(13, 'bold');
    g.fillStyle = '#8fd6e2';
    g.fillText('MAGS THINKS', 74, TALK.y + 22);
    g.font = font(17, 'italic', SERIF);
    g.fillStyle = '#d8cce6';
    g.fillText(objectiveLine(state), 74, TALK.y + 46);
    return;
  }
  const who = d.speaker;
  const color = who === 'mags' ? MAGS.color : TOWNSFOLK[who].color;
  drawPortrait(g, who, 38, TALK.y + 31, 24, state, t);
  g.textAlign = 'left';
  g.font = font(13, 'bold');
  g.fillStyle = color;
  const title = who === 'mags' ? '' : ` ${TOWNSFOLK[who].title}`;
  const nameLine = `${nameOf(who).toUpperCase()}${title.toUpperCase()}`;
  g.fillText(nameLine, 74, TALK.y + 19);
  const nameEnd = 74 + g.measureText(nameLine).width;
  g.font = font(17, '', SERIF);
  g.fillStyle = '#f6ecd8';
  const lines = wrapLines(g, `“${d.lines[d.i]}”`, 900);
  lines.slice(0, 2).forEach((l, i) => g.fillText(l, 74, TALK.y + 39 + i * 19));
  if (!choicesShowing(d)) {
    g.font = font(12, 'bold');
    g.fillStyle = 'rgba(244,230,200,0.6)';
    g.textAlign = 'right';
    g.fillText('click ▸', 1010, TALK.y + 56);
  }
  if (choicesShowing(d)) drawChoiceChips(g, state);
  if (who !== 'mags') drawRemembersChip(g, state, who, color, nameEnd + 14);
}

// While someone speaks, a chip beside their name says what they remember about Mags right now.
function drawRemembersChip(g, state, who, color, x) {
  const e = [...memoriesOf(state, who)].reverse().find((m) => m.type !== 'met' && memoryShort(m));
  if (!e) return;
  const text = `${nameOf(who).toUpperCase()} REMEMBERS: ${memoryShort(e)}`;
  g.font = font(12, 'bold');
  const w = g.measureText(text).width + 34;
  const y = TALK.y + 3;
  fillRound(g, x, y, w, 22, 11, 'rgba(22,14,30,0.92)');
  g.lineWidth = 1.5;
  g.strokeStyle = color;
  g.stroke();
  g.beginPath();
  g.arc(x + 13, y + 11, 5, 0, Math.PI * 2);
  g.fillStyle = color;
  g.fill();
  g.fillStyle = '#f4e6c8';
  g.textAlign = 'left';
  g.fillText(text, x + 24, y + 15);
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
