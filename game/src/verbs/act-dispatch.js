import { verbFor } from './smart-verb.js';
import { takeItem } from './act-take.js';
import { lookAt } from './act-look.js';
import { useSelectedOn } from './act-use-item.js';
import { goScene } from './act-exit.js';
import { talkTo } from '../dialogue/npc-topics.js';
import { walkTo } from '../walk/walk-tween.js';
import { markRead } from '../state/progress-tally.js';

// A click on a hotspot: walk there, turn to face it, then do the verb the cursor promised.
export function actOn(state, hs, forceVerb) {
  const v = forceVerb || verbFor(state, hs).verb;
  const cx = hs.rect[0] + hs.rect[2] / 2;
  walkTo(state, hs.walk.x, hs.walk.y, (s) => {
    s.player.facing = cx >= s.player.x ? 1 : -1;
    perform(s, hs, v);
  });
}

function perform(state, hs, v) {
  markRead(state, hs.id);
  if (v === 'exit') return goScene(state, hs.to, hs.entry);
  if (v === 'take') return takeItem(state, hs.item);
  if (v === 'talk') return talkTo(state, hs.npc);
  if (v === 'use') return useSelectedOn(state, hs);
  if (v === 'operate') return hs.operate(state);
  return lookAt(state, hs);
}
