import type { Metadata } from "next";
import { about, site } from "@/site.config";
import { photoById } from "@/lib/photos";
import { sizesFor } from "@/lib/sizes";
import { Picture } from "@/components/Picture";
import { BookCall } from "@/components/BookCall";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.legalName}, founded in Rome in ${site.founded} — the team, background, experience and way of working. ${site.location.line}.`,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const portrait = photoById(about.portrait);
  return (
    <article className="about">
      <header className="page-head">
        <p className="label">About</p>
        <h1 className="display">{about.heading}</h1>
        <p className="page-head__intro">{about.lead}</p>
      </header>
      <div className="about__body">
        {portrait && (
          <figure className="about__portrait">
            <Picture photo={portrait} alt={`Portrait of ${site.founder}, founder of ${site.name}`} sizes={sizesFor(0.42)} />
            <figcaption className="label">{site.location.line}</figcaption>
          </figure>
        )}
        <div className="about__text">
          {about.sections.map((section) => (
            <section key={section.title}>
              <h2 className="label">{section.title}</h2>
              {section.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </section>
          ))}
          <p>
            <BookCall />
          </p>
        </div>
      </div>
    </article>
  );
}
