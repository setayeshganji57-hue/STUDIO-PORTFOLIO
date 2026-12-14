"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from "react";

export type LightboxPhoto = { src: string; widths: number[]; width: number; height: number; alt: string };

const srcSet = (p: LightboxPhoto, ext: "avif" | "webp") => p.widths.map((w) => `${p.src}-${w}.${ext} ${w}w`).join(", ");

/**
 * Drawn as large as fits — the stage width, or the height left between the
 * top and bottom bars — but never above the photo's own size. The box is
 * sized up front, so nothing jumps while the file loads.
 */
const ratio = (p: LightboxPhoto) => (p.width / p.height).toFixed(4);
const sizesFor = (p: LightboxPhoto) => `min(100vw, calc((100dvh - 9rem) * ${ratio(p)}), ${p.width}px)`;
const widthFor = (p: LightboxPhoto) => `min(100%, calc((100dvh - 9rem) * ${ratio(p)}), ${p.width}px)`;

function Slide({ photo, hidden = false }: { photo: LightboxPhoto; hidden?: boolean }) {
  const sizes = sizesFor(photo);
  return (
    <picture className={hidden ? "lightbox__preload" : "lightbox__picture"} aria-hidden={hidden || undefined}>
      <source type="image/avif" srcSet={srcSet(photo, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(photo, "webp")} sizes={sizes} />
      <img
        src={`${photo.src}-${photo.widths[photo.widths.length - 1]}.webp`}
        width={photo.width}
        height={photo.height}
        alt={hidden ? "" : photo.alt}
        decoding="async"
        style={hidden ? undefined : { width: widthFor(photo), aspectRatio: `${photo.width} / ${photo.height}` }}
      />
    </picture>
  );
}

/**
 * Wraps a gallery: a click on any `a[data-index]` inside opens that photo full
 * screen. Previous / next with the buttons or the arrow keys; Escape, the
 * close button or a click beside the photo closes it.
 */
export function Lightbox({ photos, title, children }: { photos: LightboxPhoto[]; title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const count = photos.length;

  const go = useCallback(
    (step: number) => setIndex((i) => (i === null ? i : (i + step + count) % count)),
    [count],
  );

  const open = (event: MouseEvent<HTMLDivElement>) => {
    // Let ctrl/cmd/shift-click and middle-click open the image in a new tab as usual.
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = (event.target as HTMLElement).closest<HTMLAnchorElement>("a[data-index]");
    if (!link) return;
    event.preventDefault();
    setIndex(Number(link.dataset.index));
  };

  useEffect(() => {
    const d = dialog.current;
    if (index !== null && d && !d.open) d.showModal();
  }, [index]);

  // When it closes, bring the last photo seen into view and give it focus.
  const onClose = () => {
    const link = index === null ? null : grid.current?.querySelector<HTMLAnchorElement>(`a[data-index="${index}"]`);
    setIndex(null);
    if (link) {
      link.scrollIntoView({ block: "nearest" });
      link.focus({ preventScroll: true });
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(-1);
    }
  };

  const photo = index === null ? null : photos[index];

  return (
    <>
      <div ref={grid} onClick={open}>
        {children}
      </div>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label={`${title} — photographs`}
        onClose={onClose}
        onKeyDown={onKeyDown}
        // A click on the empty space around the photo closes it.
        onClick={(event) => {
          const target = event.target as HTMLElement;
          if (target === event.currentTarget || target.classList.contains("lightbox__stage")) dialog.current?.close();
        }}
      >
        {photo && index !== null && (
          <>
            <div className="lightbox__bar">
              <span className="label" aria-live="polite">
                {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
              <button type="button" className="menu-button" onClick={() => dialog.current?.close()} autoFocus>
                Close
              </button>
            </div>
            <div className="lightbox__stage">
              <Slide key={index} photo={photo} />
              {/* The neighbours load in the background, so the next click is instant. */}
              {count > 1 && <Slide key={`n${index}`} photo={photos[(index + 1) % count]} hidden />}
              {count > 2 && <Slide key={`p${index}`} photo={photos[(index - 1 + count) % count]} hidden />}
            </div>
            {count > 1 && (
              <div className="lightbox__nav">
                <button type="button" className="lightbox__arrow" onClick={() => go(-1)} aria-label="Previous photograph">
                  <Arrow flip />
                </button>
                <button type="button" className="lightbox__arrow" onClick={() => go(1)} aria-label="Next photograph">
                  <Arrow />
                </button>
              </div>
            )}
          </>
        )}
      </dialog>
    </>
  );
}

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 32 16" width="32" height="16" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M0 8h30M23 1l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
