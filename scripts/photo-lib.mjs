// Pure helpers used by process-photos.mjs. Covered by photo-lib.test.mjs.

/** Widths generated for every photo (px). Phones use the small ones. */
export const WIDTHS = [480, 800, 1200, 1600, 2000, 2560];

export const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".tif", ".tiff"]);

/** Widths to generate for a photo of the given original width, never upscaling. */
export function targetWidths(originalWidth, widths = WIDTHS) {
  const max = widths[widths.length - 1];
  const out = widths.filter((w) => w < originalWidth && w < max);
  out.push(Math.min(originalWidth, max));
  return [...new Set(out)].sort((a, b) => a - b);
}

/** "03-amalfi_coast-terrace" → "Amalfi coast terrace" */
export function captionFromFilename(stem) {
  const words = stem
    .replace(/^[\d\s._-]+/, "")
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!words) return "";
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Safe, lowercase file name for the web. */
export function slugify(stem) {
  return (
    stem
      .normalize("NFKD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "photo"
  );
}

/** Natural sort: "2.jpg" before "10.jpg". */
export function naturalSort(names) {
  return [...names].sort((a, b) => a.localeCompare(b, "en", { numeric: true, sensitivity: "base" }));
}

export function orientationOf(width, height) {
  const r = width / height;
  if (r > 1.05) return "landscape";
  if (r < 0.95) return "portrait";
  return "square";
}

/** EXIF orientations 5–8 rotate the image by 90°, swapping width and height. */
export function orientedSize(width, height, exifOrientation) {
  return exifOrientation && exifOrientation >= 5 ? { width: height, height: width } : { width, height };
}
