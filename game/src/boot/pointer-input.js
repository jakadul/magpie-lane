import { SCENE, STRIP, TALK, inRect } from '../core/layout.js';
import { letterLook } from '../story/letter-seal.js';
import { toStage } from '../core/canvas-stage.js';
import { ITEMS } from '../items/item-catalog.js';
import { advance, choose, choicesShowing, say } from '../dialogue/dialogue-runner.js';
import { choiceChipRects } from '../ui/dialogue-box.js';
import { slotAt } from '../inventory/inventory-strip.js';
import { selectItem } from '../inventory/satchel.js';
import { pickHotspot } from '../verbs/hotspot-picker.js';
import { actOn } from '../verbs/act-dispatch.js';
import { lookAt } from '../verbs/act-look.js';
import { walkTo, snapWalk } from '../walk/walk-tween.js';
import { unlockAudio } from '../sound/sound-board.js';
import { stripButtonAt } from '../ui/strip-buttons.js';
import { mapPlaceAt, PLACES } from '../ui/map-screen.js';
import { goScene } from '../verbs/act-exit.js';
import { askHint } from '../story/hint-voice.js';

// Mouse: left click walks, takes, talks or uses; right click looks (or puts the held thing away); double click skips the walk.
export function bindPointer(canvas, g, game) {
  canvas.addEventListener('pointermove', (e) => { game.state.mouse = toStage(canvas, e); });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('dblclick', () => snapWalk(game.state));
  canvas.addEventListener('pointerdown', (e) => {
    unlockAudio();
    const p = toStage(canvas, e);
    const s = game.state;
    s.mouse = p;
    if (e.button === 2) rightClick(s, p);
    else leftClick(game, g, s, p);
  });
}

export function startEvening(s) {
  s.mode = 'play';
  say(s, 'mags', ["The last ferry to Farrow Isle sails at the ninth bell, and I've a letter to carry across.", 'Better find the ferryman.']);
}

function leftClick(game, g, s, p) {
  if (s.mode === 'title') return startEvening(s);
  if (s.mode === 'end') return game.restart();
  if (s.mode === 'ledger') { s.mode = 'play'; return; }
  if (s.mode === 'map') {
    const place = mapPlaceAt(s, p.x, p.y);
    s.mode = 'play';
    if (place && place !== s.scene) goScene(s, place, PLACES[place].entry);
    return;
  }
  if (s.end) return;
  const btn = stripButtonAt(p.x, p.y);
  if (btn) return pressButton(s, btn);
  if (s.dialogue) {
    // Choices answer on their chips; the speech band reads on; a click anywhere else ends the talk and acts at once.
    if (choicesShowing(s.dialogue)) {
      const hit = choiceChipRects(g, s).find((r) => p.x >= r.x && p.x < r.x + r.w && p.y >= r.y && p.y < r.y + r.h);
      if (hit) return choose(s, hit.i);
    } else if (inRect(TALK, p.x, p.y)) return advance(s);
    if (inRect(TALK, p.x, p.y)) return;
    s.dialogue = null;
  }
  if (inRect(STRIP, p.x, p.y)) {
    const id = slotAt(s, p.x, p.y);
    if (id) selectItem(s, id);
    return;
  }
  if (!inRect(SCENE, p.x, p.y)) return;
  const hs = pickHotspot(s, p.x, p.y);
  if (hs) actOn(s, hs);
  else walkTo(s, p.x, p.y);
}

// The journal and the map open over the scene; the hint is Mags thinking out loud.
export function pressButton(s, btn) {
  if (btn.id === 'hint') {
    s.mode = 'play';
    return askHint(s);
  }
  s.dialogue = null;
  s.mode = s.mode === btn.mode ? 'play' : btn.mode;
}

function rightClick(s, p) {
  if (s.mode !== 'play' || s.end) return;
  if (s.selected) { s.selected = null; return; }
  if (s.dialogue) return advance(s);
  if (inRect(STRIP, p.x, p.y)) {
    const id = slotAt(s, p.x, p.y);
    if (id) say(s, 'mags', id === 'letter' ? letterLook(s) : ITEMS[id].look);
    return;
  }
  const hs = pickHotspot(s, p.x, p.y);
  if (hs) lookAt(s, hs);
}
