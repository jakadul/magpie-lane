import { noticeGapsOnEnter } from '../memory/owner-notices.js';
import { footTick } from '../sound/sound-board.js';

// Walking through an exit changes the scene at once; owners inside look round for their missing things.
export function goScene(state, to, entryX) {
  state.scene = to;
  if (state.visited && !state.visited.includes(to)) state.visited.push(to);
  const p = state.player;
  p.x = p.tx = entryX;
  p.y = p.ty = 474;
  p.walking = false;
  p.facing = entryX > 512 ? -1 : 1;
  state.pending = null;
  state.dialogue = null;
  state.fade = 0.18;
  footTick();
  noticeGapsOnEnter(state);
}
