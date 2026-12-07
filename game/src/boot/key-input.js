import { advance, choose, choicesShowing } from '../dialogue/dialogue-runner.js';
import { selectItem } from '../inventory/satchel.js';
import { startEvening } from './pointer-input.js';

// Keyboard: Tab shows every hotspot while held, L opens the memory ledger, 1-6 pick a choice or a satchel item,
// Space/Enter read on, Esc puts things away.
export function bindKeys(game) {
  window.addEventListener('keydown', (e) => {
    const s = game.state;
    if (e.key === 'Tab') { e.preventDefault(); s.reveal = true; return; }
    if (s.mode === 'title' && (e.key === 'Enter' || e.key === ' ')) return startEvening(s);
    if (s.mode === 'end' && (e.key === 'Enter' || e.key === ' ' || e.key === 'r')) return game.restart();
    if (e.key === 'l' || e.key === 'L') {
      if (s.mode === 'play') s.mode = 'ledger';
      else if (s.mode === 'ledger') s.mode = 'play';
      return;
    }
    if (e.key === 'Escape') {
      if (s.mode === 'ledger') s.mode = 'play';
      else if (s.dialogue) s.dialogue = null;
      else s.selected = null;
      return;
    }
    if (s.mode !== 'play' || s.end) return;
    if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); advance(s); return; }
    const n = Number(e.key);
    if (n >= 1 && n <= 9) {
      if (choicesShowing(s.dialogue)) choose(s, n - 1);
      else if (!s.dialogue && s.bag[n - 1]) selectItem(s, s.bag[n - 1]);
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.key === 'Tab') game.state.reveal = false;
  });
}
