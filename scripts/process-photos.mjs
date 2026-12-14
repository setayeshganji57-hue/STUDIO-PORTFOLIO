// Turns full-size photos in /photos/<category>/<project>/ into web-ready images.
//
// For every photo it writes AVIF + WebP files at several widths into
// public/_img/, a tiny blurred preview, and records everything in
// generated/photos.json, which the site reads at build time.
//
// Encoded files are cached in .next/cache/sg-photos (Vercel keeps that folder
// between deploys), so only new or changed photos are processed.
//
// Runs automatically before `npm run dev` and `npm run build`.

import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import {
  IMAGE_EXTENSIONS,
  captionFromFilename,
  naturalSort,
  orientationOf,
  orientedSize,
  slugify,
  targetWidths,
} from "./photo-lib.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const PHOTOS_DIR = path.join(ROOT, "photos");
const OUT_DIR = path.join(ROOT, "public", "_img");
const CACHE_DIR = path.join(ROOT, ".next", "cache", "sg-photos");
const MANIFEST = path.join(ROOT, "generated", "photos.json");

/**
 * Encoding settings. Changing any of them re-encodes every photo.
 * AVIF effort 2 is ~5x faster than effort 4 for ~15% larger files; it keeps a
 * build without cache well inside Vercel's 45-minute build limit.
 */
const SETTINGS = {
  version: 2,
  avif: { quality: 52, effort: 2, chromaSubsampling: "4:2:0" },
  webp: { quality: 78, effort: 4, smartSubsample: true },
  blurWidth: 16,
  og: { width: 1200, height: 630, quality: 82 },
};
const SETTINGS_KEY = JSON.stringify(SETTINGS);

const exists = (p) => fs.access(p).then(() => true, () => false);

/** Every folder under /photos that directly contains images, e.g. "hotels-travel/villa-bellevue". */
async function listFolders(dir = PHOTOS_DIR, prefix = "") {
  if (!(await exists(dir))) return [];
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const found = [];
  if (prefix && entries.some((e) => e.isFile() && IMAGE_EXTENSIONS.has(path.extname(e.name).toLowerCase()))) {
    found.push(prefix);
  }
  for (const e of naturalSort(entries.filter((e) => e.isDirectory() && !e.name.startsWith(".")).map((e) => e.name))) {
    found.push(...(await listFolders(path.join(dir, e), prefix ? `${prefix}/${e}` : e)));
  }
  return found;
}

async function listPhotos(folder) {
  const entries = await fs.readdir(path.join(PHOTOS_DIR, folder), { withFileTypes: true });
  return naturalSort(
    entries
      .filter((e) => e.isFile() && !e.name.startsWith("."))
      .map((e) => e.name)
      .filter((name) => IMAGE_EXTENSIONS.has(path.extname(name).toLowerCase())),
  );
}

/** Encode one photo into the cache (or reuse the cached result). */
async function encode(file, hash, wantOg) {
  const dir = path.join(CACHE_DIR, hash);
  const metaPath = path.join(dir, "meta.json");
  const ogPath = path.join(dir, "og.jpg");

  let meta = (await exists(metaPath)) ? JSON.parse(await fs.readFile(metaPath, "utf8")) : null;
  const needsOg = wantOg && !(await exists(ogPath));
  if (meta && !needsOg) return { meta, dir, cached: true };

  const input = await fs.readFile(file);
  const info = await sharp(input).metadata();
  const { width, height } = orientedSize(info.width, info.height, info.orientation);

  // Decode once, colour-correct to sRGB, rotate by EXIF, cap at the largest size.
  const widths = targetWidths(width);
  const maxWidth = widths[widths.length - 1];
  const base = await sharp(input, { failOn: "none" })
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });
  const fromBase = () =>
    sharp(base.data, { raw: { width: base.info.width, height: base.info.height, channels: base.info.channels } });

  await fs.mkdir(dir, { recursive: true });

  if (!meta) {
    await Promise.all(
      widths.flatMap((w) => [
        fromBase().resize({ width: w }).avif(SETTINGS.avif).toFile(path.join(dir, `${w}.avif`)),
        fromBase().resize({ width: w }).webp(SETTINGS.webp).toFile(path.join(dir, `${w}.webp`)),
      ]),
    );
    const blur = await fromBase().resize({ width: SETTINGS.blurWidth }).webp({ quality: 40 }).toBuffer();
    meta = {
      width,
      height,
      widths,
      blur: `data:image/webp;base64,${blur.toString("base64")}`,
    };
    await fs.writeFile(metaPath, JSON.stringify(meta));
  }

  if (wantOg && !(await exists(ogPath))) {
    await fromBase()
      .resize({ width: SETTINGS.og.width, height: SETTINGS.og.height, fit: "cover", position: "attention" })
      .jpeg({ quality: SETTINGS.og.quality, mozjpeg: true })
      .toFile(ogPath);
  }

  return { meta, dir, cached: false };
}

async function main() {
  const started = Date.now();
  await fs.rm(OUT_DIR, { recursive: true, force: true });
  await fs.mkdir(OUT_DIR, { recursive: true });
  await fs.mkdir(CACHE_DIR, { recursive: true });

  const manifest = { folders: {}, og: {} };
  const usedHashes = new Set();
  let total = 0;
  let encoded = 0;
  const warnings = [];

  for (const folder of await listFolders()) {
    const files = await listPhotos(folder);
    const photos = [];
    const webFolder = folder.split("/").map(slugify).join("/");
    const seen = new Set();

    for (const [index, name] of files.entries()) {
      const file = path.join(PHOTOS_DIR, folder, name);
      const stem = path.basename(name, path.extname(name));
      let slug = slugify(stem);
      while (seen.has(slug)) slug += "-x";
      seen.add(slug);

      try {
        const bytes = await fs.readFile(file);
        const hash = createHash("sha1").update(bytes).update(SETTINGS_KEY).digest("hex").slice(0, 10);
        const { meta, dir, cached } = await encode(file, hash, index === 0);
        usedHashes.add(hash);
        total += 1;
        if (!cached) encoded += 1;

        const destDir = path.join(OUT_DIR, webFolder);
        await fs.mkdir(destDir, { recursive: true });
        const base = `${slug}-${hash}`;
        for (const w of meta.widths) {
          for (const ext of ["avif", "webp"]) {
            await fs.copyFile(path.join(dir, `${w}.${ext}`), path.join(destDir, `${base}-${w}.${ext}`));
          }
        }
        if (index === 0) {
          await fs.mkdir(path.join(OUT_DIR, "og"), { recursive: true });
          const ogName = `${webFolder.replace(/\//g, "--")}-${hash}.jpg`;
          await fs.copyFile(path.join(dir, "og.jpg"), path.join(OUT_DIR, "og", ogName));
          manifest.og[folder] = `/_img/og/${ogName}`;
        }

        photos.push({
          id: `${folder}/${stem}`,
          folder,
          caption: captionFromFilename(stem),
          width: meta.width,
          height: meta.height,
          orientation: orientationOf(meta.width, meta.height),
          src: `/_img/${webFolder}/${base}`,
          widths: meta.widths,
          blur: meta.blur,
        });
      } catch (error) {
        warnings.push(`  ! skipped ${folder}/${name}: ${error.message}`);
      }
    }
    manifest.folders[folder] = photos;
  }

  // Remove cache entries for photos that no longer exist.
  for (const entry of await fs.readdir(CACHE_DIR)) {
    if (!usedHashes.has(entry)) await fs.rm(path.join(CACHE_DIR, entry), { recursive: true, force: true });
  }

  await fs.mkdir(path.dirname(MANIFEST), { recursive: true });
  await fs.writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");

  const seconds = ((Date.now() - started) / 1000).toFixed(1);
  console.log(`photos: ${total} ready (${encoded} newly processed, ${total - encoded} from cache) in ${seconds}s`);
  if (warnings.length) console.warn(warnings.join("\n"));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
