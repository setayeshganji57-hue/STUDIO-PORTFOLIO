import type { Photo } from "@/lib/photos";

type Props = {
  photo: Photo;
  alt: string;
  /** The `sizes` attribute — how wide the image is drawn on each screen. */
  sizes: string;
  /** Only for the first, above-the-fold image. Everything else lazy-loads. */
  priority?: boolean;
  className?: string;
  /** For art direction: serve another photo when this media query matches. */
  alternate?: { photo: Photo; media: string; sizes: string };
};

const srcSet = (p: Photo, ext: "avif" | "webp") => p.widths.map((w) => `${p.src}-${w}.${ext} ${w}w`).join(", ");

/** Blurred placeholder shown behind the image until it has loaded. */
function blurBackground(p: Photo): string {
  const w = 320;
  const h = Math.round((w * p.height) / p.width);
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}'>` +
    `<filter id='b' color-interpolation-filters='sRGB'><feGaussianBlur stdDeviation='18'/>` +
    `<feComponentTransfer><feFuncA type='discrete' tableValues='1 1'/></feComponentTransfer></filter>` +
    `<image width='100%' height='100%' preserveAspectRatio='none' filter='url(#b)' href='${p.blur}'/></svg>`;
  return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
}

export function Picture({ photo, alt, sizes, priority = false, className, alternate }: Props) {
  const fallbackWidth = photo.widths.find((w) => w >= 1200) ?? photo.widths[photo.widths.length - 1];
  return (
    <picture className={className}>
      {alternate && (
        <>
          <source media={alternate.media} type="image/avif" srcSet={srcSet(alternate.photo, "avif")} sizes={alternate.sizes} />
          <source media={alternate.media} type="image/webp" srcSet={srcSet(alternate.photo, "webp")} sizes={alternate.sizes} />
        </>
      )}
      <source type="image/avif" srcSet={srcSet(photo, "avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(photo, "webp")} sizes={sizes} />
      <img
        src={`${photo.src}-${fallbackWidth}.webp`}
        width={photo.width}
        height={photo.height}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : undefined}
        style={{ backgroundImage: blurBackground(photo) }}
      />
    </picture>
  );
}
