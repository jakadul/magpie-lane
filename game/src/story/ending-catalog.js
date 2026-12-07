// The five ways the evening can end, numbered so the epilogue can say which one you found.
export const ENDINGS = [
  { id: 'honest', n: 1, grade: 'HONEST MAGPIE', title: 'THE LAST FERRY LEAVES SALTMARROW' },
  { id: 'forgiven', n: 2, grade: 'FORGIVEN MAGPIE', title: 'THE LAST FERRY LEAVES SALTMARROW' },
  { id: 'unsealed', n: 3, grade: 'UNSEALED', title: 'THE FERRY LEFT WITH YOUR SEAT EMPTY' },
  { id: 'gap', n: 4, grade: 'LIGHT-FINGERED', title: 'THE FERRY LEFT WITHOUT YOU' },
  { id: 'dark', n: 5, grade: 'STILL ON THE QUAY', title: 'THE NINTH BELL RANG OVER A DARK QUAY' },
];

export function endingById(id) {
  return ENDINGS.find((e) => e.id === id);
}
