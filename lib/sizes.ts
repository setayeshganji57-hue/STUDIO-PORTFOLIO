/**
 * Builds the `sizes` attribute for an image taking `fraction` of the content
 * width on tablet/desktop and `mobile` of the screen on phones. Matches the
 * page padding in globals.css (20 / 48 / 80px) and the 1600px max width.
 */
export function sizesFor(fraction: number, mobile = "calc(100vw - 40px)"): string {
  const pct = (fraction * 100).toFixed(2);
  return [
    `(min-width: 1760px) ${Math.round(1600 * fraction)}px`,
    `(min-width: 1200px) calc(${pct}vw - ${Math.round(160 * fraction)}px)`,
    `(min-width: 768px) calc(${pct}vw - ${Math.round(96 * fraction)}px)`,
    mobile,
  ].join(", ");
}
