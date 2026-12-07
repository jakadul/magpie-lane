import { SCENE } from '../core/layout.js';
import { sceneOf } from '../scenes/scene-registry.js';
import { backdropFor } from '../paint/backdrop-cache.js';
import { drawItemProps } from '../items/item-props.js';
import { drawActors } from '../actors/actor-layer.js';
import { cursorIntent } from '../verbs/cursor-intent.js';
import { drawCursor } from '../verbs/cursor-glyphs.js';
import { drawHotspotReveal } from '../ui/hotspot-reveal.js';
import { drawHoverLabel } from '../ui/hover-label.js';
import { drawToasts } from '../ui/toast-ribbons.js';
import { drawTopHud } from '../ui/top-hud.js';
import { drawDialogueBox } from '../ui/dialogue-box.js';
import { drawInventoryStrip } from '../inventory/inventory-strip.js';
import { drawStripButtons } from '../ui/strip-buttons.js';
import { drawStatsBar } from '../ui/stats-bar.js';
import { drawMemoryPanel } from '../ui/memory-panel.js';
import { drawMapScreen } from '../ui/map-screen.js';
import { drawLedger } from '../ui/ledger-screen.js';
import { drawTitleCard } from '../ui/title-card.js';
import { drawEpilogue } from '../ui/end-epilogue.js';

// One frame, back to front: painted backdrop, live light, objects and gaps, people, labels, then the frame UI.
export function renderFrame(g, state) {
  const t = state.time;
  if (state.mode === 'title') {
    drawTitleCard(g, state, t);
    drawCursor(g, state, { kind: 'point' });
    return;
  }
  if (state.mode === 'end') {
    drawEpilogue(g, state, t);
    drawCursor(g, state, { kind: 'point' });
    return;
  }
  const scene = sceneOf(state.scene);
  g.drawImage(backdropFor(state.scene, state.seed), 0, 0);
  const intent = cursorIntent(state);
  g.save();
  g.beginPath();
  g.rect(SCENE.x, SCENE.y, SCENE.w, SCENE.h);
  g.clip();
  scene.drawLive(g, state, t);
  drawItemProps(g, state, t);
  drawActors(g, state, t);
  if (intent.hs) outlineHotspot(g, intent.hs, t);
  if (state.reveal) drawHotspotReveal(g, state, intent.hs);
  if (state.fade > 0) {
    g.fillStyle = `rgba(10,6,18,${Math.min(1, state.fade / 0.18)})`;
    g.fillRect(SCENE.x, SCENE.y, SCENE.w, SCENE.h);
  }
  g.restore();
  if (state.mode === 'play' && state.showMemory) drawMemoryPanel(g, state);
  drawToasts(g, state);
  drawTopHud(g, state);
  if (state.mode === 'ledger' || state.mode === 'map') drawStatsBar(g, state);
  drawDialogueBox(g, state, t);
  drawInventoryStrip(g, state);
  drawStripButtons(g, state);
  const overlay = state.mode === 'ledger' || state.mode === 'map';
  if (state.mode === 'ledger') drawLedger(g, state, t);
  else if (state.mode === 'map') drawMapScreen(g, state, t);
  else drawHoverLabel(g, state, intent);
  drawCursor(g, state, overlay ? { kind: 'point' } : intent);
}

function outlineHotspot(g, hs, t) {
  const [x, y, w, h] = hs.rect;
  g.save();
  g.lineWidth = 2;
  g.setLineDash([8, 6]);
  g.lineDashOffset = -t * 20;
  g.strokeStyle = 'rgba(255,230,170,0.7)';
  g.strokeRect(x + 0.5, y + 0.5, w, h);
  g.restore();
}
