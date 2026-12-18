import Link from "next/link";
import { booking, categories, home, site } from "@/site.config";
import { photoById, projectCover } from "@/lib/photos";
import { links, roman } from "@/lib/site";
import { sizesFor } from "@/lib/sizes";
import { Picture } from "@/components/Picture";
import { HeroSequence } from "@/components/HeroSequence";
import { BookCall } from "@/components/BookCall";

const TALL_VIEWPORT = "(max-aspect-ratio: 1/1)";

/** Columns of the work index on wide screens: one row up to six, otherwise even rows. */
const indexColumns = categories.length <= 6 ? categories.length : categories.length % 3 === 0 ? 3 : 4;

export default function HomePage() {
  const slides = home.hero
    .map((slide, i) => {
      const wide = photoById(slide.wide);
      const tall = photoById(slide.tall) ?? wide;
      if (!wide || !tall) return null;
      return (
        <Picture
          key={slide.wide}
          photo={wide}
          alt={`${wide.caption || "Opening photograph"} — ${site.name}`}
          sizes={sizesFor(1)}
          priority={i === 0}
          alternate={{ photo: tall, media: TALL_VIEWPORT, sizes: sizesFor(1) }}
        />
      );
    })
    .filter((s) => s !== null);

  return (
    <>
      {slides.length > 0 && <HeroSequence slides={slides} label={`Selected photographs by ${site.name}`} />}

      <section className="intro">
        <h1 className="intro__line">{home.intro}</h1>
        <div className="intro__aside">
          <p className="label">
            Est. {site.founded} · {site.location.line}
          </p>
          <BookCall />
          <p className="intro__note">{booking.note}</p>
        </div>
      </section>

      <section className="index" aria-labelledby="work-heading">
        <h2 id="work-heading" className="label index__heading">
          {home.workHeading}
        </h2>
        <ul className="index__grid" style={{ "--cols": indexColumns } as React.CSSProperties}>
          {categories.map((c, i) => {
            const cover = photoById(`${c.folder}/${c.cover}`) ?? (c.projects[0] && projectCover(c, c.projects[0]));
            const count = c.projects.length;
            return (
              <li key={c.slug}>
                <Link href={`/work/${c.slug}`} className="index__item">
                  <span className="index__image">
                    {cover && (
                      <Picture
                        photo={cover}
                        alt=""
                        sizes={`(min-width: 1100px) calc((min(100vw, 1760px) - 160px) / ${indexColumns}), (min-width: 768px) calc((100vw - 96px) / 3), calc(50vw - 26px)`}
                      />
                    )}
                  </span>
                  <span className="index__title">
                    <span className="numeral">{roman(i + 1)}</span>
                    {c.title}
                  </span>
                  <span className="label index__count">
                    {count} {count === 1 ? "project" : "projects"}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="closing">
        <h2 className="closing__heading">{home.closingHeading}</h2>
        <p className="closing__text">{home.closingText}</p>
        <p className="closing__actions">
          <BookCall />
          {links.email && (
            <a href={links.email} className="cta cta--quiet">
              {site.email}
            </a>
          )}
        </p>
      </section>
    </>
  );
}
