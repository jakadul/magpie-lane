// Fonts and text helpers. Body text never goes below 13px so it stays readable when the screen is shrunk.
export const SERIF = 'Georgia, "DejaVu Serif", "Times New Roman", serif';
export const SANS = 'Verdana, "DejaVu Sans", Arial, sans-serif';

export function font(size, weight = '', family = SANS) {
  return `${weight} ${size}px ${family}`.trim();
}

export function wrapLines(g, text, maxW) {
  const words = text.split(' ');
  const out = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (g.measureText(next).width > maxW && cur) {
      out.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur) out.push(cur);
  return out;
}

export function shadowText(g, text, x, y, color, shadow = 'rgba(10,6,18,0.75)') {
  g.fillStyle = shadow;
  g.fillText(text, x + 1.5, y + 1.5);
  g.fillStyle = color;
  g.fillText(text, x, y);
}
