/**
 * Approximate width of a word in the display face (Archivo ExtraBold at 72%
 * width, in capitals), in em. M and W are much wider than average and I much
 * narrower, so the letters themselves matter more than the count.
 */
// Calibrated against the rendered .display-md style:
// "PHARMACEUTICALS" measures about 8.0em and "SSBWINGS" about 4.3em.
export function wordWidthEm(word: string) {
  let em = 0;
  for (const ch of word.toUpperCase()) {
    if (/[MW]/.test(ch)) em += 0.76;
    else if (/[IJ]/.test(ch)) em += 0.27;
    else if (/[A-Z0-9]/.test(ch)) em += 0.54;
    else if (ch === "&") em += 0.6;
    else em += 0.25;
  }
  return em;
}

/** Width in em of the widest word, which decides how large the heading can be. */
export const widestWordEm = (text: string) => Math.max(...text.split(/\s+/).map(wordWidthEm));

/**
 * Font size that lets the longest word of a display heading fit on one line.
 * Use inside an element with `@container`: cqw is relative to that container,
 * so the cap follows the real column width.
 */
export function fitHeading(text: string, max: string) {
  return `min(${max}, ${(100 / (widestWordEm(text) * 1.12)).toFixed(2)}cqw)`;
}
