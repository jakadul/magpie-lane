import { quay } from './lantern-quay.js';
import { shop } from './clockmaker-shop.js';
import { tower } from './bell-tower.js';
import { kitchen } from './tea-kitchen.js';

// The four places of the evening, by id.
export const SCENES = { quay, shop, tower, kitchen };

export function sceneOf(id) {
  return SCENES[id];
}
