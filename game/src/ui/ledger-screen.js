import { FOLK_IDS, TOWNSFOLK } from '../actors/townsfolk.js';
import { ITEMS } from '../items/item-catalog.js';
import { drawPortrait } from '../actors/portrait.js';
import { memoriesOf } from '../memory/npc-memory.js';
import { recentLines } from '../memory/memory-lines.js';
import { gapsOf, owedItems } from '../memory/gap-ledger.js';
import { trustOf, trustWord } from '../memory/trust-from-memory.js';
import { font, SERIF, wrapLines } from './text-kit.js';
import { fillRound } from '../paint/brush-kit.js';

// Press L: what each person in Saltmarrow remembers about Mags tonight, and what they are still missing.
export function drawLedger(g, state, t) {
  g.fillStyle = 'rgba(14,8,22,0.88)';
  g.fillRect(0, 40, 1024, 460);
  g.textAlign = 'center';
  g.font = font(24, 'bold', SERIF);
  g.fillStyle = '#f4e6c8';
  g.fillText('What Saltmarrow remembers', 512, 82);
  FOLK_IDS.forEach((who, i) => card(g, state, who, 16 + (i % 3) * 336, 88 + Math.floor(i / 3) * 200, t));
  g.font = font(13, 'bold');
  g.fillStyle = 'rgba(244,230,200,0.7)';
  g.textAlign = 'center';
  g.fillText('L or click to close', 512, 494);
}

function card(g, state, who, x, y, t) {
  const f = TOWNSFOLK[who];
  fillRound(g, x, y, 324, 192, 12, 'rgba(255,240,220,0.07)');
  g.lineWidth = 2;
  g.strokeStyle = f.color;
  g.stroke();
  drawPortrait(g, who, x + 38, y + 44, 28, state, t);
  g.textAlign = 'left';
  g.font = font(16, 'bold');
  g.fillStyle = f.color;
  g.fillText(f.name.toUpperCase(), x + 76, y + 28);
  g.font = font(13, 'bold');
  g.fillStyle = '#cfc4dc';
  g.fillText(f.title, x + 76, y + 46);
  g.fillStyle = '#ffd58a';
  g.fillText(trustWord(trustOf(state, who)), x + 76, y + 64);
  const lines = recentLines(memoriesOf(state, who), 4);
  g.font = font(13, 'italic', SERIF);
  g.fillStyle = '#f4e6c8';
  if (!lines.length) g.fillText('Has not met you yet.', x + 14, y + 96);
  let ly = y + 96;
  for (const l of lines) {
    for (const part of wrapLines(g, `“${l}”`, 296).slice(0, 2)) {
      if (ly > y + 162) break;
      g.fillText(part, x + 14, ly);
      ly += 17;
    }
  }
  const miss = gapsOf(state, who);
  const owed = owedItems(state).filter((id) => ITEMS[id].owner === who);
  g.font = font(13, 'bold');
  let text = 'MISSES NOTHING';
  g.fillStyle = '#8fe0b0';
  if (miss.length) { text = `MISSES: ${miss.map((id) => ITEMS[id].short).join(', ')}`; g.fillStyle = '#ff9a70'; }
  else if (owed.length) { text = `LENT YOU: ${owed.map((id) => ITEMS[id].short).join(', ')} · BACK BY NINE`; g.fillStyle = '#8fd6e2'; }
  g.fillText(text, x + 14, y + 180);
}
