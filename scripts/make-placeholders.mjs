// Creates neutral placeholder JPGs in /photos/<folder>/ until real photos exist.
// Run once with: node scripts/make-placeholders.mjs
// Never overwrites existing files. Delete the placeholders when you add your own.

import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");

// Soft, desaturated tones per category: [shadow, mid, light]
const PALETTES = {
  "hotels-travel": ["#8c8173", "#c9bba6", "#ece4d6"],
  portraits: ["#5e5955", "#a39a92", "#ddd6cf"],
  "weddings-events": ["#9b8f86", "#d6cbc2", "#f3eee8"],
  "food-beverage": ["#6e5a48", "#b39578", "#e6d6c2"],
  about: ["#6a645e", "#aaa197", "#e2dbd2"],
};

const SEQUENCE = ["landscape", "portrait", "portrait", "landscape", "landscape", "portrait", "portrait", "landscape"];
const SIZE = { landscape: [3000, 2000], portrait: [2000, 2500] };

function svg(width, height, [dark, mid, light], seed, label) {
  const cx = 20 + ((seed * 37) % 60);
  const cy = 15 + ((seed * 53) % 50);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="${seed % 2 ? 1 : 0.3}" y2="1">
      <stop offset="0" stop-color="${light}"/>
      <stop offset="0.55" stop-color="${mid}"/>
      <stop offset="1" stop-color="${dark}"/>
    </linearGradient>
    <radialGradient id="l" cx="${cx}%" cy="${cy}%" r="55%">
      <stop offset="0" stop-color="#fffaf2" stop-opacity="0.75"/>
      <stop offset="1" stop-color="#fffaf2" stop-opacity="0"/>
    </radialGradient>
    <filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="${seed}"/>
      <feColorMatrix type="saturate" values="0"/></filter>
  </defs>
  <rect width="100%" height="100%" fill="url(#g)"/>
  <rect width="100%" height="100%" fill="url(#l)"/>
  <rect width="100%" height="100%" filter="url(#n)" opacity="0.09"/>
  <text x="50%" y="50%" text-anchor="middle" font-family="serif" font-style="italic"
    font-size="${Math.round(width / 40)}" fill="#ffffff" fill-opacity="0.7">${label}</text>
</svg>`;
}

for (const [folder, palette] of Object.entries(PALETTES)) {
  const dir = path.join(ROOT, "photos", folder);
  await fs.mkdir(dir, { recursive: true });
  const sequence = folder === "about" ? ["portrait"] : SEQUENCE;
  for (const [i, kind] of sequence.entries()) {
    const n = String(i + 1).padStart(2, "0");
    const file = path.join(dir, `${n}-placeholder-${kind}.jpg`);
    if (await fs.access(file).then(() => true, () => false)) continue;
    const [w, h] = SIZE[kind];
    const seed = i + folder.length * 7;
    await sharp(Buffer.from(svg(w, h, palette, seed, `Placeholder ${n}`)))
      .jpeg({ quality: 86, mozjpeg: true })
      .toFile(file);
    console.log("created", path.relative(ROOT, file));
  }
}
