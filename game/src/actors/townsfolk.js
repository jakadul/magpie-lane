// The six people of Saltmarrow and where they stand. Each one remembers what Mags does in front of them.
export const TOWNSFOLK = {
  odo: { id: 'odo', name: 'Odo', title: 'the ferryman', scene: 'quay', x: 770, y: 474, color: '#e0b040' },
  wren: { id: 'wren', name: 'Wren', title: 'the clockmaker', scene: 'shop', x: 640, y: 474, color: '#7fb08a' },
  pim: { id: 'pim', name: 'Pim', title: 'the bell-boy', scene: 'tower', x: 330, y: 470, color: '#7fa4e0' },
  hessa: { id: 'hessa', name: 'Hessa', title: 'the cook', scene: 'kitchen', x: 610, y: 474, color: '#e07a6a' },
  tamsin: { id: 'tamsin', name: 'Tamsin', title: 'the net-mender', scene: 'loft', x: 600, y: 474, color: '#c89ad8' },
  bram: { id: 'bram', name: 'Bram', title: 'the harbour-master', scene: 'office', x: 690, y: 474, color: '#d8a860' },
};

export const MAGS = { id: 'mags', name: 'Mags', title: 'the courier', color: '#bfe6ee' };

export const FOLK_IDS = Object.keys(TOWNSFOLK);

// How tall each figure stands above its feet, for hotspots and the marks over their heads.
export const FOLK_HEIGHT = { odo: 214, wren: 198, pim: 116, hessa: 198, tamsin: 178, bram: 216 };

export function folkIn(sceneId) {
  return FOLK_IDS.filter((id) => TOWNSFOLK[id].scene === sceneId);
}

export function nameOf(id) {
  if (id === 'mags') return MAGS.name;
  return TOWNSFOLK[id] ? TOWNSFOLK[id].name : id;
}
