import { W, H, SCENE } from '../core/layout.js';
import { seededRng } from '../core/seeded-rng.js';
import { sceneOf } from '../scenes/scene-registry.js';
import { brushPass } from './brush-texture.js';
import { vignette } from './vignette.js';

// Each scene is painted once, brushed over and framed, then kept as an offscreen canvas.
const cache = new Map();

export function backdropFor(sceneId, seed) {
  const key = `${sceneId}:${seed}`;
  if (cache.has(key)) return cache.get(key);
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  const rng = seededRng(seed * 7919 + sceneId.length * 131);
  g.save();
  g.beginPath();
  g.rect(SCENE.x, SCENE.y, SCENE.w, SCENE.h);
  g.clip();
  sceneOf(sceneId).paint(g, rng);
  brushPass(g, SCENE, rng);
  brushPass(g, SCENE, rng, { count: 2200, len: 4, width: 2, alpha: 0.4 });
  vignette(g, SCENE, 0.5);
  g.restore();
  cache.set(key, c);
  return c;
}
