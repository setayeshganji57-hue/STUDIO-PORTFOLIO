import type { Metadata } from "next";
import { about, site } from "@/site.config";
import { photoById } from "@/lib/photos";
import { Picture } from "@/components/Picture";
import { BookCall } from "@/components/BookCall";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.legalName}, founded in Rome in ${site.founded} — the team, background, experience and way of working. ${site.location.line}.`,
  alternates: { canonical: "/about" },
};

const pad = (n: number) => String(n).padStart(2, "0");

export default function AboutPage() {
  const portrait = photoById(about.portrait);
  return (
    <article className="about">
      <header className="page-head about__head">
        <p className="label">About</p>
        <h1 className="display">{about.heading}</h1>
        <p className="about__lead">{about.lead}</p>
      </header>

      <div className="about__intro">
        {portrait && (
          <figure className="about__portrait">
            <Picture
              photo={portrait}
              alt={`Portrait of ${site.founder}, founder of ${site.name}`}
              sizes="(min-width: 1760px) 760px, (min-width: 900px) calc(50vw - 90px), calc(100vw - 40px)"
            />
            <figcaption className="label">
              {site.founder}, founder · {site.location.line}
            </figcaption>
          </figure>
        )}
        <div className="about__facts">
          <dl className="facts">
            {about.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="label">{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="services" aria-label="What we deliver">
            {about.services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="about__sections">
        {about.sections.map((section, i) => (
          <section key={section.title} className="about__section">
            <h2 className="about__title">
              <span className="about__num">{pad(i + 1)}</span>
              {section.title}
            </h2>
            <div className="about__copy">
              {section.paragraphs.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="about__closing">
        <h2 className="about__closing-heading">{about.closing.heading}</h2>
        <p className="about__closing-text">{about.closing.text}</p>
        <BookCall />
      </section>
    </article>
  );
}
