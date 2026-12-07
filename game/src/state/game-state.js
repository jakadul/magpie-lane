import { ITEMS } from '../items/item-catalog.js';

// One evening in Saltmarrow: where Mags stands, what she carries, where every object is,
// what each townsperson remembers, and how far the tower clock has got.
export function createGameState(seed = 7) {
  const items = {};
  for (const it of Object.values(ITEMS)) {
    items[it.id] = { where: it.start, lent: false, gifted: false, settled: false };
  }
  return {
    seed,
    mode: 'title',
    scene: 'quay',
    player: { x: 300, y: 474, tx: 300, ty: 474, facing: 1, walking: false, phase: 0 },
    pending: null,
    bag: ['bead', 'letter', 'button'],
    selected: null,
    items,
    memory: {
      odo: [],
      wren: [],
      pim: [{ type: 'hid', item: 'ladle', act: 0 }],
      hessa: [{ type: 'noticed', item: 'ladle', act: 0, since: 'Tuesday' }],
      tamsin: [],
      bram: [{ type: 'noticed', item: 'seal', act: 0, since: 'Monday' }],
    },
    flags: {},
    clock: { bell: 8, running: false, actsLeft: null, rung: false },
    dialogue: null,
    toasts: [],
    acts: [],
    visited: ['quay'],
    read: [],
    lastRead: {},
    rereads: 0,
    hints: 0,
    mouse: { x: 512, y: 300 },
    reveal: false,
    showMemory: true,
    fade: 0,
    time: 0,
    endTimer: 0,
    end: null,
    frozen: false,
  };
}
