import type { CSSProperties } from "react";
import type { Photo } from "@/lib/photos";
import { site } from "@/site.config";
import { Picture } from "./Picture";
import { Lightbox, type LightboxPhoto } from "./Lightbox";

/**
 * Grid geometry, shared with `.grid` in globals.css: a column is ROW_UNITS
 * rows wide, and the gap between photos is GAP_UNITS rows. Each photo spans
 * as many rows as its height needs, so photos keep their own shape and each
 * one goes into the shortest column (a masonry layout in plain CSS grid).
 */
const ROW_UNITS = 100;
const GAP_UNITS = 3;

function rowSpan(width: number, height: number): number {
  return Math.round((ROW_UNITS * height) / width) + GAP_UNITS;
}

/** 2 columns on phones, 3 from 900px. Matches the page padding and the 1600px max width. */
const SIZES = [
  "(min-width: 1760px) 530px",
  "(min-width: 1200px) calc(33.3vw - 57px)",
  "(min-width: 900px) calc(33.3vw - 35px)",
  "(min-width: 768px) calc(50vw - 51px)",
  "calc(50vw - 23px)",
].join(", ");

const largest = (p: Photo) => `${p.src}-${p.widths[p.widths.length - 1]}.webp`;

export function Gallery({ photos, title }: { photos: Photo[]; title: string }) {
  const alt = (photo: Photo, i: number) =>
    photo.caption ? `${photo.caption} — ${title} by ${site.name}` : `${title} photograph ${i + 1} by ${site.name}`;

  const lightboxPhotos: LightboxPhoto[] = photos.map((p, i) => ({
    src: p.src,
    widths: p.widths,
    width: p.width,
    height: p.height,
    alt: alt(p, i),
  }));

  return (
    <div className="gallery">
      <Lightbox photos={lightboxPhotos} title={title}>
        <ul className="grid">
          {photos.map((photo, i) => (
            <li
              key={photo.id}
              className="grid__item"
              style={{ "--span": rowSpan(photo.width, photo.height) } as CSSProperties}
            >
              {/* Opens the lightbox; without JavaScript it opens the full-size image. */}
              <a href={largest(photo)} data-index={i}>
                {/* The first row is on the first screen: load it straight away. */}
                <Picture photo={photo} alt={alt(photo, i)} sizes={SIZES} priority={i < 3} />
              </a>
            </li>
          ))}
        </ul>
      </Lightbox>
    </div>
  );
}
