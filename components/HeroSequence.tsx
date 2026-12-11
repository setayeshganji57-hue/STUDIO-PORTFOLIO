"use client";

import { useEffect, useState, type ReactNode } from "react";

const INTERVAL = 6500;

/**
 * Opening sequence. The first slide is server-rendered and loads first; the
 * others are only added once the page has finished loading, so they never
 * compete with it. Respects "reduce motion" and can be paused.
 */
export function HeroSequence({ slides, label }: { slides: ReactNode[]; label: string }) {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = slides.length;

  useEffect(() => {
    if (count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
    const start = () => window.setTimeout(() => setReady(true), 1200);
    if (document.readyState === "complete") {
      const id = start();
      return () => window.clearTimeout(id);
    }
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, [count]);

  useEffect(() => {
    if (!ready || paused) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setActive((i) => (i + 1) % count);
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [ready, paused, count]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <section className="hero" aria-roledescription="carousel" aria-label={label}>
      <div className="hero__frame">
        {slides.map((slide, i) =>
          i === 0 || ready ? (
            <div
              key={i}
              className="hero__slide"
              data-active={i === active}
              aria-hidden={i !== active}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
            >
              {slide}
            </div>
          ) : null,
        )}
      </div>
      {count > 1 && (
        <div className="hero__meta">
          <span className="label">
            {pad(active + 1)} — {pad(count)}
          </span>
          <button
            type="button"
            className="label hero__toggle"
            onClick={() => setPaused((p) => !p)}
            aria-pressed={paused}
            disabled={!ready}
          >
            {paused ? "Play" : "Pause"}
          </button>
        </div>
      )}
    </section>
  );
}
