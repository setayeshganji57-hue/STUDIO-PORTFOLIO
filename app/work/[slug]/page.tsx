import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, site } from "@/site.config";
import { categoryPhotoCount, ogImageFor, projectCover, projectFolder, projectPhotos } from "@/lib/photos";
import { projectMeta, roman } from "@/lib/site";
import { Picture } from "@/components/Picture";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  const first = category.projects[0];
  const og = first && ogImageFor(projectFolder(category, first));
  return {
    title: `${category.title} photography in Rome & Europe`,
    description: category.seoDescription,
    alternates: { canonical: `/work/${category.slug}` },
    openGraph: {
      title: `${category.title} — ${site.legalName}`,
      description: category.seoDescription,
      url: `/work/${category.slug}`,
      images: og ? [{ url: og, width: 1200, height: 630, alt: category.title }] : undefined,
    },
  };
}

export default async function CategoryPage({ params }: Params) {
  const { slug } = await params;
  const index = categories.findIndex((c) => c.slug === slug);
  if (index === -1) notFound();
  const category = categories[index];
  const next = categories[(index + 1) % categories.length];
  const projects = category.projects;
  const photoCount = categoryPhotoCount(category);

  return (
    <article className="category">
      <header className="page-head">
        <p className="label">
          Work — {roman(index + 1)} / {roman(categories.length)}
        </p>
        <h1 className="display">{category.title}</h1>
        <p className="page-head__intro">{category.intro}</p>
        <p className="label page-head__count">
          {projects.length} {projects.length === 1 ? "project" : "projects"} · {photoCount} photographs
        </p>
      </header>

      {projects.length > 0 ? (
        <ul className="projects">
          {projects.map((project, i) => {
            const cover = projectCover(category, project);
            const count = projectPhotos(category, project).length;
            const meta = projectMeta(project);
            return (
              <li key={project.slug}>
                <Link href={`/work/${category.slug}/${project.slug}`} className="project-card">
                  <span className="project-card__image">
                    {cover && (
                      <Picture
                        photo={cover}
                        alt=""
                        priority={i === 0}
                        sizes="(min-width: 1760px) 520px, (min-width: 1200px) calc(33.3vw - 69px), (min-width: 1100px) calc(33.3vw - 48px), (min-width: 768px) calc(50vw - 60px), calc(100vw - 40px)"
                      />
                    )}
                  </span>
                  <span className="project-card__text">
                    <span className="numeral">{String(i + 1).padStart(2, "0")}</span>
                    <span className="project-card__title">{project.title}</span>
                    {meta && <span className="label">{meta}</span>}
                    <span className="label project-card__count">{count} photographs</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      ) : (
        <p className="empty">New work coming soon.</p>
      )}

      <nav className="next" aria-label="Next category">
        <Link href={`/work/${next.slug}`}>
          <span className="label">Next</span>
          <span className="next__title">
            <span className="numeral">{roman(categories.indexOf(next) + 1)}</span>
            {next.title}
          </span>
        </Link>
        <Link href="/contact" className="cta">
          Enquire about {category.title.toLowerCase()}
        </Link>
      </nav>
    </article>
  );
}
