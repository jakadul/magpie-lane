import { quay } from './lantern-quay.js';
import { shop } from './clockmaker-shop.js';
import { tower } from './bell-tower.js';
import { kitchen } from './tea-kitchen.js';
import { loft } from './net-loft.js';
import { office } from './harbour-office.js';

// The six places of the evening, by id.
export const SCENES = { quay, shop, tower, kitchen, loft, office };
export const SCENE_IDS = Object.keys(SCENES);

export function sceneOf(id) {
  return SCENES[id];
}
