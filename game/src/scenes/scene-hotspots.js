import { sceneOf } from './scene-registry.js';
import { itemHotspots } from '../items/item-hotspots.js';
import { folkIn, TOWNSFOLK, FOLK_HEIGHT } from '../actors/townsfolk.js';

// Everything clickable in the current scene, back to front: fixed things, then objects, then people.
export function hotspotsFor(state) {
  const scene = sceneOf(state.scene);
  const list = scene.things(state).slice();
  list.push(...itemHotspots(state));
  for (const who of folkIn(state.scene)) {
    const f = TOWNSFOLK[who];
    const tall = (FOLK_HEIGHT[who] || 186) < 150 ? 120 : 186;
    list.push({
      id: `npc-${who}`, kind: 'npc', npc: who, label: `${f.name} ${f.title}`,
      rect: [f.x - 46, f.y - tall, 92, tall + 6],
      walk: { x: f.x + (f.x > 512 ? -96 : 96), y: 474 },
    });
  }
  return list;
}
