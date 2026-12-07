// Every object in Saltmarrow that can be carried. Each one belongs to someone; that is the whole game.
// home: where it lives in a scene (stage-pixel rect). start: where it is when the evening begins.
// returnTo: 'home' puts it back on its hook or shelf, 'owner' puts it in the owner's hands (spectacles get worn).
export const ITEMS = {
  bead: {
    id: 'bead', name: 'sea-glass bead', short: 'bead', article: 'a sea-glass bead', owner: 'mags', start: 'bag',
    look: 'Green sea-glass from home. Worth exactly one honest apology.',
  },
  letter: {
    id: 'letter', name: 'letter for Farrow Isle', short: 'letter', article: 'a letter', owner: 'mags', start: 'bag',
    look: 'The letter I carry for Farrow Isle. Isle post crosses only with the harbour seal on it.',
  },
  button: {
    id: 'button', name: 'brass coat button', short: 'button', article: 'a brass button', owner: 'mags', start: 'bag',
    look: 'A brass button off my own coat. Shiny, and mine to give away.',
  },
  specs: {
    id: 'specs', name: "Wren's spectacles", short: 'spectacles', article: 'her spectacles', owner: 'wren', start: 'home',
    home: { scene: 'quay', x: 168, y: 384, w: 60, h: 26 }, returnTo: 'owner',
    look: 'Brass reading glasses on the net crate. Someone is squinting somewhere.',
  },
  boathook: {
    id: 'boathook', name: 'boathook', short: 'boathook', article: 'his boathook', owner: 'odo', start: 'home',
    home: { scene: 'quay', x: 926, y: 296, w: 34, h: 170 }, returnTo: 'home',
    look: "Odo's boathook, polished by forty winters of his hands.",
  },
  key: {
    id: 'key', name: 'brass winding key', short: 'winding key', article: 'her winding key', owner: 'wren', start: 'home',
    home: { scene: 'shop', x: 276, y: 232, w: 46, h: 58 }, returnTo: 'home',
    look: 'The only key that opens the tower clock. It hangs where Wren can see it.',
  },
  cuckoo: {
    id: 'cuckoo', name: 'wooden cuckoo', short: 'cuckoo', article: 'her wooden cuckoo', owner: 'wren', start: 'home',
    home: { scene: 'shop', x: 436, y: 330, w: 52, h: 38 }, returnTo: 'home',
    look: 'A half-painted cuckoo waiting for its clock. Pretty. Useless to you.',
  },
  whistle: {
    id: 'whistle', name: 'tin whistle', short: 'whistle', article: 'his tin whistle', owner: 'pim', start: 'home',
    home: { scene: 'tower', x: 196, y: 446, w: 56, h: 22 }, returnTo: 'home',
    look: "Pim's tin whistle. He plays it badly and often.",
  },
  ladle: {
    id: 'ladle', name: "Hessa's ladle", short: 'ladle', article: 'her ladle', owner: 'hessa', start: 'clock',
    home: { scene: 'kitchen', x: 424, y: 176, w: 36, h: 96 }, returnTo: 'home',
    look: 'A long copper ladle. It has been missing from its hook since Tuesday.',
  },
  oil: {
    id: 'oil', name: 'jar of lamp oil', short: 'lamp oil', article: 'her lamp oil', owner: 'hessa', start: 'home',
    home: { scene: 'kitchen', x: 222, y: 230, w: 46, h: 60 }, returnTo: 'home',
    look: 'Amber lamp oil, the last of the jar. Hessa fries supper in it.',
  },
  seal: {
    id: 'seal', name: "Bram's harbour seal", short: 'harbour seal', article: 'his harbour seal', owner: 'bram', start: 'nest',
    home: { scene: 'office', x: 452, y: 352, w: 34, h: 40 }, returnTo: 'home',
    look: 'A brass seal with an anchor on it. No letter crosses to the Isle without its mark.',
  },
  thimble: {
    id: 'thimble', name: "Tamsin's silver thimble", short: 'thimble', article: 'her silver thimble', owner: 'tamsin', start: 'home',
    home: { scene: 'loft', x: 392, y: 380, w: 30, h: 30 }, returnTo: 'home',
    look: "A silver thimble, worn thin by forty years of nets. It shines like a gull's dream.",
  },
  tidebook: {
    id: 'tidebook', name: 'tide book', short: 'tide book', article: 'his tide book', owner: 'bram', start: 'home',
    home: { scene: 'office', x: 214, y: 230, w: 54, h: 44 }, returnTo: 'home',
    look: "Bram's tide book: every boat in and out of Saltmarrow, in a square careful hand.",
  },
  kettle: {
    id: 'kettle', name: 'copper kettle', short: 'kettle', article: 'her copper kettle', owner: 'hessa', start: 'home',
    home: { scene: 'kitchen', x: 716, y: 292, w: 66, h: 50 }, returnTo: 'home',
    look: 'Copper kettle, singing softly. Taking it would only make Hessa sing louder.',
  },
};

// Things that went missing before the evening began: taking them out of there opens no new gap.
export const STRAY_PLACES = ['clock', 'nest'];

export const ITEM_IDS = Object.keys(ITEMS);

export function itemsHomeIn(sceneId) {
  return ITEM_IDS.filter((id) => ITEMS[id].home && ITEMS[id].home.scene === sceneId);
}
