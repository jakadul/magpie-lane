// The four people of Saltmarrow and where they stand. Each one remembers what Mags does in front of them.
export const TOWNSFOLK = {
  odo: { id: 'odo', name: 'Odo', title: 'the ferryman', scene: 'quay', x: 770, y: 474, color: '#e0b040' },
  wren: { id: 'wren', name: 'Wren', title: 'the clockmaker', scene: 'shop', x: 640, y: 474, color: '#7fb08a' },
  pim: { id: 'pim', name: 'Pim', title: 'the bell-boy', scene: 'tower', x: 330, y: 470, color: '#7fa4e0' },
  hessa: { id: 'hessa', name: 'Hessa', title: 'the cook', scene: 'kitchen', x: 610, y: 474, color: '#e07a6a' },
};

export const MAGS = { id: 'mags', name: 'Mags', title: 'the courier', color: '#bfe6ee' };

export const FOLK_IDS = Object.keys(TOWNSFOLK);

export function folkIn(sceneId) {
  return FOLK_IDS.filter((id) => TOWNSFOLK[id].scene === sceneId);
}

export function nameOf(id) {
  if (id === 'mags') return MAGS.name;
  return TOWNSFOLK[id] ? TOWNSFOLK[id].name : id;
}
