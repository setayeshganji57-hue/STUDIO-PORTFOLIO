import type { Photo } from "@/lib/photos";
import { plate } from "@/lib/site";
import { sizesFor } from "@/lib/sizes";
import { Picture } from "./Picture";
import { site } from "@/site.config";

type Row =
  | { kind: "full"; items: [Photo] }
  | { kind: "wide"; side: "left" | "right"; items: [Photo] }
  | { kind: "single"; side: "left" | "right"; items: [Photo] }
  | { kind: "pair"; flip: boolean; items: [Photo, Photo] };

/**
 * Lays photos out like an exhibition sequence: wide images alternate between
 * full width and two-thirds, tall images pair up as a spread.
 */
export function buildRows(photos: Photo[]): Row[] {
  const rows: Row[] = [];
  let landscapes = 0;
  let singles = 0;
  let pairs = 0;
  for (let i = 0; i < photos.length; i++) {
    const p = photos[i];
    const next = photos[i + 1];
    if (p.orientation !== "landscape") {
      if (next && next.orientation !== "landscape") {
        rows.push({ kind: "pair", flip: pairs++ % 2 === 1, items: [p, next] });
        i++;
      } else {
        rows.push({ kind: "single", side: singles++ % 2 ? "right" : "left", items: [p] });
      }
    } else {
      const n = landscapes++;
      const full = n % 2 === 0 && p.width >= FULL_WIDTH_MIN;
      rows.push(full ? { kind: "full", items: [p] } : { kind: "wide", side: n % 4 === 1 ? "right" : "left", items: [p] });
    }
  }
  return rows;
}

/** Below this width a photo is never shown full-width, so it isn't stretched on large screens. */
const FULL_WIDTH_MIN = 1600;

const FRACTION = { full: 1, wide: 0.67, single: 0.42, pairLarge: 0.58, pairSmall: 0.34 };

export function Gallery({ photos, title }: { photos: Photo[]; title: string }) {
  let n = 0;
  const figure = (photo: Photo, fraction: number, extra = "") => {
    n += 1;
    const caption = photo.caption;
    const alt = caption ? `${caption} — ${title} by ${site.name}` : `${title} photograph ${n} by ${site.name}`;
    return (
      <figure className={`plate ${extra}`} key={photo.id}>
        {/* The first photo is on the first screen: load it straight away. */}
        <Picture photo={photo} alt={alt} sizes={sizesFor(fraction)} priority={n === 1} />
        <figcaption>
          <span className="label">{plate(n)}</span>
          {caption && <span className="plate__caption">{caption}</span>}
        </figcaption>
      </figure>
    );
  };

  return (
    <div className="gallery">
      {buildRows(photos).map((row, i) => {
        switch (row.kind) {
          case "full":
            return (
              <div className="row row--full" key={i}>
                {figure(row.items[0], FRACTION.full)}
              </div>
            );
          case "wide":
            return (
              <div className={`row row--wide row--${row.side}`} key={i}>
                {figure(row.items[0], FRACTION.wide)}
              </div>
            );
          case "single":
            return (
              <div className={`row row--single row--${row.side}`} key={i}>
                {figure(row.items[0], FRACTION.single)}
              </div>
            );
          case "pair":
            return (
              <div className={`row row--pair${row.flip ? " row--flip" : ""}`} key={i}>
                {figure(row.items[0], row.flip ? FRACTION.pairSmall : FRACTION.pairLarge, "plate--a")}
                {figure(row.items[1], row.flip ? FRACTION.pairLarge : FRACTION.pairSmall, "plate--b")}
              </div>
            );
        }
      })}
    </div>
  );
}
