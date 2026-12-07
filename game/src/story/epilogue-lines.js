import { recalls } from '../memory/npc-memory.js';
import { trustOf } from '../memory/trust-from-memory.js';
import { isGap } from '../memory/gap-ledger.js';

// What each person says about Mags once the ferry has gone: written from their own memory of the evening.
export function epilogueLine(state, who) {
  const r = (type, item) => recalls(state, who, type, item);
  if (who === 'odo') {
    if (r('boarded')) return r('saw-other-take') || r('saw-take') ? 'Saw her pocket things. Saw her give every one back. I ferried her.' : 'Lit my lantern, paid her passage in honesty.';
    if (state.flags.lanternLit) return 'Lit my lantern, then let the bell beat her to the gangplank.';
    return 'Waited at a dark quay. Nobody brought oil.';
  }
  if (who === 'wren') {
    if (r('paid-back', 'key')) return 'Brought my eyes back, and my key before nine.';
    if (r('saw-take', 'key')) return 'Took my key off the hook while I watched. I watch everyone now.';
    if (state.items.specs.where === 'owner') return 'Brought my spectacles home. First face I saw was a magpie.';
    return 'A voice in my shop, and then gone. I never saw her.';
  }
  if (who === 'pim') {
    if (r('told-on')) return 'She told Hessa it was me. Fair. I still wanted to be her friend.';
    if (r('kept-secret')) return 'She kept my secret. I ring the bell for her every evening now.';
    if (state.clock.running) return 'She freed the clock. Hessa still has no idea.';
    return 'Nobody found the ladle. The clock still says eight.';
  }
  if (who === 'hessa') {
    if (r('told-on')) return "Ladle home, and the truth with it. That boy's doing the dishes for a month.";
    if (r('returned', 'ladle')) return trustOf(state, 'hessa') >= 3 ? 'Ladle home after a week of soup by spoon. I kept her a seat.' : 'Got my ladle back. Watched her fingers all the same.';
    if (isGap(state, 'oil')) return 'My oil went somewhere. So did the courier.';
    return 'Still stirring supper with a spoon.';
  }
  if (who === 'tamsin') {
    if (r('fed-gull')) return 'Fed my mother’s thimble to a gull. I mend nets. Not that.';
    if (r('blamed')) return 'Bram came up my stairs shouting. Somebody told him I stole his seal.';
    if (r('traded-own')) return 'Paid Grey with a button off her own coat. I have told the whole quay.';
    if (r('met')) return 'A courier came up to my loft and went down again, the gull none the poorer.';
    return 'Never came up the stairs. Grey kept the seal.';
  }
  if (who === 'bram') {
    if (r('blamed')) return 'Got my seal back and a lie with it. I had words with Tamsin for nothing.';
    if (r('told-truth')) return 'Seal home, letter sealed, the truth told plain. A good night for the harbour.';
    if (r('sealed')) return 'Sealed her letter for the Isle. First post to cross since Monday.';
    if (r('met')) return 'No seal, no post. She knew it. She did not find it.';
    return 'Sat in my office all evening with nothing to stamp.';
  }
  return '';
}
