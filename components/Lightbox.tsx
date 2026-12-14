"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  type TouchEvent,
} from "react";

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
 * screen. Previous / next with the buttons, the arrow keys or a swipe left /
 * right on touch screens; Escape, the close button or a tap beside the photo
 * closes it.
 */
export function Lightbox({ photos, title, children }: { photos: LightboxPhoto[]; title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const count = photos.length;

  // Swipe: the photo follows the finger sideways; past SWIPE_MIN px it moves on.
  const touch = useRef<{ x: number; y: number; dx: number; horizontal: boolean | null } | null>(null);
  const swiped = useRef(false);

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

  // A drag on the photo must not also start a browser scroll (that would
  // swallow the next tap), so it is cancelled here. React's touch listeners are
  // passive and cannot do this.
  const isOpen = index !== null;
  useEffect(() => {
    const el = stage.current;
    if (!isOpen || !el) return;
    const block = (event: globalThis.TouchEvent) => {
      const t = touch.current;
      if (!t || event.touches.length !== 1) return;
      const dx = event.touches[0].clientX - t.x;
      const dy = event.touches[0].clientY - t.y;
      // Decide once, after a few pixels, whether this is a sideways swipe.
      if (t.horizontal === null && Math.hypot(dx, dy) > 8) t.horizontal = Math.abs(dx) > Math.abs(dy);
      // Nothing in the viewer scrolls, so a one-finger drag never starts a scroll.
      if (t.horizontal !== null && event.cancelable) event.preventDefault();
    };
    el.addEventListener("touchmove", block, { passive: false });
    return () => el.removeEventListener("touchmove", block);
  }, [isOpen]);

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

  const shift = (dx: number, animate = false) => {
    const picture = stage.current?.querySelector<HTMLElement>(".lightbox__picture");
    if (!picture) return;
    picture.style.transition = animate ? "transform 0.2s ease-out" : "none";
    picture.style.transform = dx ? `translateX(${dx}px)` : "";
  };

  const onTouchStart = (event: TouchEvent) => {
    swiped.current = false;
    if (event.touches.length !== 1) return (touch.current = null);
    touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY, dx: 0, horizontal: null };
  };

  const onTouchMove = (event: TouchEvent) => {
    const t = touch.current;
    if (!t || event.touches.length !== 1) return;
    // Whether it is a sideways swipe is decided in the listener below.
    if (!t.horizontal) return;
    const dx = event.touches[0].clientX - t.x;
    t.dx = dx;
    shift(dx);
  };

  const onTouchEnd = () => {
    const t = touch.current;
    touch.current = null;
    if (!t?.horizontal) return;
    swiped.current = true;
    if (count > 1 && Math.abs(t.dx) > SWIPE_MIN) {
      shift(0);
      go(t.dx < 0 ? 1 : -1);
    } else {
      shift(0, true);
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
          // The tap that ends a swipe is not a click on the background.
          if (swiped.current) return void (swiped.current = false);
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
            <div
              ref={stage}
              className="lightbox__stage"
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              onTouchCancel={() => {
                touch.current = null;
                shift(0, true);
              }}
            >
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

/** How far, in pixels, a swipe must travel to change photo. */
const SWIPE_MIN = 50;

function Arrow({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 32 16" width="32" height="16" aria-hidden="true" style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <path d="M0 8h30M23 1l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}
