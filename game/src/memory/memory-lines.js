import { ITEMS } from '../items/item-catalog.js';
import { nameOf } from '../actors/townsfolk.js';

// How a townsperson would put a memory into words, for the ledger and the epilogue.
export function memoryLine(e) {
  const it = e.item ? ITEMS[e.item] : null;
  const thing = it ? it.short : '';
  switch (e.type) {
    case 'saw-take': return `Saw you take my ${thing}.`;
    case 'saw-other-take': return `Saw you pocket ${nameOf(it.owner)}'s ${thing}.`;
    case 'saw-free': return `Watched you pull the ${thing} out of the works.`;
    case 'noticed': return e.since ? `My ${thing} has been missing since ${e.since}.` : `Found my ${thing} gone.`;
    case 'returned': return `You brought my ${thing} back.`;
    case 'paid-back': return `My ${thing} came back, as promised.`;
    case 'lent': return `Lent you my ${thing}.`;
    case 'gave': return `Gave you my ${thing}.`;
    case 'settled': return `Took your bead for the ${thing}.`;
    case 'hid': return `Hid the ${thing} and told nobody.`;
    case 'told-on': return 'Heard you told on Pim.';
    case 'kept-secret': return "You kept Pim's secret.";
    case 'promised': return 'You swore not to tell.';
    case 'met': return 'Met you on the quay.';
    case 'lit-lantern': return 'You lit my lantern.';
    case 'boarded': return 'Ferried you to Farrow Isle.';
    case 'refused': return `Turned you away: ${nameOf(it.owner)} missed the ${thing}.`;
    default: return '';
  }
}

export function recentLines(list, n = 3) {
  return list.map(memoryLine).filter(Boolean).slice(-n);
}
