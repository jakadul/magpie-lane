import { FOLK_IDS, TOWNSFOLK } from '../actors/townsfolk.js';
import { ITEMS } from '../items/item-catalog.js';
import { drawPortrait } from '../actors/portrait.js';
import { memoriesOf } from '../memory/npc-memory.js';
import { recentLines } from '../memory/memory-lines.js';
import { gapsOf, owedItems } from '../memory/gap-ledger.js';
import { trustOf, trustWord } from '../memory/trust-from-memory.js';
import { font, SERIF } from './text-kit.js';
import { fillRound } from '../paint/brush-kit.js';

// Press L: what each person in Saltmarrow remembers about Mags tonight, and what they are still missing.
export function drawLedger(g, state, t) {
  g.fillStyle = 'rgba(14,8,22,0.88)';
  g.fillRect(0, 40, 1024, 460);
  g.textAlign = 'center';
  g.font = font(24, 'bold', SERIF);
  g.fillStyle = '#f4e6c8';
  g.fillText('What Saltmarrow remembers', 512, 76);
  FOLK_IDS.forEach((who, i) => card(g, state, who, 24 + (i % 2) * 494, 92 + Math.floor(i / 2) * 200, t));
  g.font = font(13, 'bold');
  g.fillStyle = 'rgba(244,230,200,0.7)';
  g.textAlign = 'center';
  g.fillText('L or click to close', 512, 494);
}

function card(g, state, who, x, y, t) {
  const f = TOWNSFOLK[who];
  fillRound(g, x, y, 482, 190, 12, 'rgba(255,240,220,0.07)');
  g.lineWidth = 2;
  g.strokeStyle = f.color;
  g.stroke();
  drawPortrait(g, who, x + 52, y + 56, 38, state, t);
  g.textAlign = 'left';
  g.font = font(16, 'bold');
  g.fillStyle = f.color;
  g.fillText(`${f.name.toUpperCase()} ${f.title.toUpperCase()}`, x + 104, y + 30);
  g.font = font(13, 'bold');
  g.fillStyle = '#cfc4dc';
  g.fillText(trustWord(trustOf(state, who)), x + 104, y + 50);
  const lines = recentLines(memoriesOf(state, who), 4);
  g.font = font(15, 'italic', SERIF);
  g.fillStyle = '#f4e6c8';
  if (!lines.length) g.fillText('Has not met you yet.', x + 104, y + 78);
  lines.forEach((l, i) => g.fillText(`“${l}”`, x + 104, y + 78 + i * 22));
  const miss = gapsOf(state, who);
  const owed = owedItems(state).filter((id) => ITEMS[id].owner === who);
  g.font = font(13, 'bold');
  let text = 'MISSES NOTHING';
  g.fillStyle = '#8fe0b0';
  if (miss.length) { text = `MISSES: ${miss.map((id) => ITEMS[id].short).join(', ')}`; g.fillStyle = '#ff9a70'; }
  else if (owed.length) { text = `LENT YOU: ${owed.map((id) => ITEMS[id].short).join(', ')} · BACK BY NINE`; g.fillStyle = '#8fd6e2'; }
  g.fillText(text, x + 104, y + 174);
}
