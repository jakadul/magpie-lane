import { tally } from '../state/progress-tally.js';
import { changedCount } from '../state/re-reads.js';
import { hotspotsFor } from '../scenes/scene-hotspots.js';
import { font } from './text-kit.js';

// A thin bar under the title strip: how much of Saltmarrow you have seen, and how much it has seen of you.
export function drawStatsBar(g, state) {
  const n = tally(state);
  const parts = [
    ['PLACES', `${n.scenes}/${n.scenesAll}`],
    ['HOTSPOTS READ', `${n.read}/${n.readAll}`],
    ['DEEDS REMEMBERED', String(n.deeds)],
    ['GAPS MENDED', String(n.mended)],
    ['RE-READS', String(n.rereads)],
    ['ENDINGS', String(n.endings)],
  ];
  g.fillStyle = 'rgba(14,9,20,0.78)';
  g.fillRect(0, 40, 1024, 20);
  g.fillStyle = 'rgba(201,162,74,0.55)';
  g.fillRect(0, 59, 1024, 1);
  g.font = font(11, 'bold');
  g.textAlign = 'left';
  let x = 14;
  for (const [label, value] of parts) {
    g.fillStyle = 'rgba(232,210,168,0.75)';
    g.fillText(label, x, 54);
    x += g.measureText(label).width + 5;
    g.fillStyle = '#ffd58a';
    g.fillText(value, x, 54);
    x += g.measureText(value).width + 16;
  }
  const fresh = changedCount(state, hotspotsFor(state));
  g.textAlign = 'right';
  g.fillStyle = fresh ? '#9fe8c0' : 'rgba(232,210,168,0.6)';
  g.fillText(fresh ? `✦ ${fresh} CHANGED HERE   ACT ${state.acts.length}` : `ACT ${state.acts.length}`, 1010, 54);
}
