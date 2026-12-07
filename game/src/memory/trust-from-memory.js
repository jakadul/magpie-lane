import { memoriesOf } from './npc-memory.js';

// Trust is never stored: it is read from what each person remembers.
const WEIGHT = {
  'saw-take': -2,
  noticed: -1,
  'saw-other-take': -1,
  returned: 2,
  'paid-back': 2,
  settled: 1,
  gave: 1,
  lent: 1,
  'kept-secret': 2,
  'told-on': -2,
  'saw-free': 1,
  'lit-lantern': 1,
  boarded: 1,
  'traded-own': 2,
  'fed-gull': -3,
  sealed: 1,
  'told-truth': 1,
  blamed: -2,
};

export function trustOf(state, who) {
  // A gap that was open before Mags arrived ("since Tuesday") is not held against her.
  return memoriesOf(state, who).reduce((sum, e) => sum + (e.since ? 0 : WEIGHT[e.type] || 0), 0);
}

export function trustWord(score) {
  if (score >= 3) return 'TRUSTS YOU';
  if (score >= 1) return 'WARMING TO YOU';
  if (score === 0) return 'UNSURE OF YOU';
  return 'WARY OF YOU';
}
