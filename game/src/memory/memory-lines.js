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
    case 'traded-own': return `Saw you pay the gull with your own ${thing}.`;
    case 'fed-gull': return `Watched you feed my ${thing} to the gull.`;
    case 'sealed': return 'Pressed my anchor into your letter.';
    case 'told-truth': return 'You told me straight: the gull had it.';
    case 'blamed': return e.item ? 'Heard you blamed Tamsin for the seal.' : 'Heard you blamed someone.';
    case 'refused-post': return 'Turned you away: your letter had no seal.';
    case 'refused': return `Turned you away: ${nameOf(it.owner)} missed the ${thing}.`;
    default: return '';
  }
}

export function recentLines(list, n = 3) {
  return list.map(memoryLine).filter(Boolean).slice(-n);
}

// The same memories cut down to a few words, for the panel in the corner of the scene.
export function memoryShort(e) {
  const it = e.item ? ITEMS[e.item] : null;
  const thing = it ? it.short : '';
  switch (e.type) {
    case 'saw-take': return `saw you take my ${thing}`;
    case 'saw-other-take': return `saw you pocket the ${thing}`;
    case 'saw-free': return `saw you free the ${thing}`;
    case 'returned': return `you brought my ${thing} back`;
    case 'paid-back': return `${thing} back, as promised`;
    case 'lent': return `lent you my ${thing}`;
    case 'gave': return `gave you my ${thing}`;
    case 'settled': return 'took your bead, square';
    case 'told-on': return 'you told on Pim';
    case 'kept-secret': return 'you kept his secret';
    case 'promised': return 'you swore not to tell';
    case 'met': return 'met you, making up mind';
    case 'confessed': return 'told you his secret';
    case 'saw-open': return 'saw you open the clock';
    case 'lit-lantern': return 'you lit my lantern';
    case 'boarded': return 'ferried you across';
    case 'refused': return `refused you: ${nameOf(it.owner)}'s ${thing}`;
    case 'refused-post': return 'refused your unsealed letter';
    case 'traded-own': return `you paid the gull, your ${thing}`;
    case 'fed-gull': return `you fed my ${thing} to the gull`;
    case 'sealed': return 'sealed your letter';
    case 'told-truth': return 'you told the truth';
    case 'blamed': return 'heard you blamed Tamsin';
    case 'hid': return 'hid the ladle, told nobody';
    default: return '';
  }
}
