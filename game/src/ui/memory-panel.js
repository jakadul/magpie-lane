import { FOLK_IDS, TOWNSFOLK } from '../actors/townsfolk.js';
import { ITEMS } from '../items/item-catalog.js';
import { memoriesOf } from '../memory/npc-memory.js';
import { memoryShort } from '../memory/memory-lines.js';
import { gapsOf, owedItems } from '../memory/gap-ledger.js';
import { trustOf } from '../memory/trust-from-memory.js';
import { font } from './text-kit.js';
import { fillRound } from '../paint/brush-kit.js';

// "Saltmarrow remembers": one row per townsperson, open in the corner of the scene unless R folds it away. A gap they feel comes
// first; otherwise the last thing they saw you do; a heart, a warning or a question mark says how it sits.
export const PANEL = { x: 8, y: 66, w: 286, row: 19 };

export function panelRows(state) {
  return FOLK_IDS.map((who) => {
    const mem = memoriesOf(state, who).filter((e) => e.type !== 'noticed');
    const missing = gapsOf(state, who);
    const owed = owedItems(state).filter((id) => ITEMS[id].owner === who);
    const met = mem.some((e) => e.type === 'met' || e.type === 'confessed') || mem.length > 0;
    const trust = trustOf(state, who);
    let text = met ? 'making up their mind' : 'not met yet';
    let tone = met ? 'mid' : 'dim';
    const last = [...mem].reverse().find((e) => memoryShort(e));
    if (last) text = memoryShort(last);
    if (last && BAD.includes(last.type)) tone = 'bad';
    else if (last && GOOD.includes(last.type)) tone = 'good';
    if (owed.length) { text = `lent you the ${ITEMS[owed[0]].short}`; tone = 'lent'; }
    if (missing.length) { text = `misses the ${ITEMS[missing[0]].short}`; tone = 'bad'; }
    else if (tone === 'mid' && trust >= 2) tone = 'good';
    else if (tone === 'mid' && trust < 0) tone = 'bad';
    return { who, text, tone };
  });
}

const BAD = ['saw-take', 'saw-other-take', 'told-on', 'refused', 'refused-post', 'blamed', 'fed-gull'];
const GOOD = ['returned', 'paid-back', 'kept-secret', 'gave', 'settled', 'lent', 'lit-lantern', 'boarded', 'traded-own', 'sealed', 'told-truth', 'promised'];

const TONE = {
  good: ['#3a8a6a', '♥', '#bff0d4'],
  bad: ['#c84a36', '!', '#ffc2b0'],
  lent: ['#2a7a9a', '↺', '#c8eef8'],
  mid: ['#6a6080', '?', '#e8dcf0'],
  dim: ['#3a3446', '·', 'rgba(220,210,230,0.45)'],
};

export function drawMemoryPanel(g, state) {
  const rows = panelRows(state);
  const { x, y, w, row } = PANEL;
  const h = 26 + rows.length * row + 4;
  fillRound(g, x, y, w, h, 10, 'rgba(16,10,22,0.82)');
  g.lineWidth = 1.5;
  g.strokeStyle = 'rgba(201,162,74,0.7)';
  g.stroke();
  g.textAlign = 'left';
  g.font = font(12, 'bold');
  g.fillStyle = '#ffb88a';
  g.fillText('SALTMARROW REMEMBERS YOU', x + 10, y + 17);
  rows.forEach((r, i) => {
    const yy = y + 26 + i * row;
    const [bg, glyph, fg] = TONE[r.tone];
    g.beginPath();
    g.arc(x + 17, yy + 7, 7, 0, Math.PI * 2);
    g.fillStyle = bg;
    g.fill();
    g.fillStyle = '#fff6e6';
    g.textAlign = 'center';
    g.font = font(10, 'bold');
    g.fillText(glyph, x + 17, yy + 11);
    g.textAlign = 'left';
    g.font = font(12, 'bold');
    g.fillStyle = TOWNSFOLK[r.who].color;
    const name = TOWNSFOLK[r.who].name;
    g.fillText(name, x + 30, yy + 11);
    const nw = g.measureText(name).width;
    g.font = font(12, 'italic');
    g.fillStyle = fg;
    g.fillText(r.text, x + 36 + nw, yy + 11);
  });
}
