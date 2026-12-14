import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, site } from "@/site.config";
import { ogImageFor, projectFolder, projectPhotos } from "@/lib/photos";
import { projectMeta } from "@/lib/site";
import { Gallery } from "@/components/Gallery";

type Params = { params: Promise<{ slug: string; project: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.flatMap((c) => c.projects.map((p) => ({ slug: c.slug, project: p.slug })));
}

function find(slug: string, projectSlug: string) {
  const category = categories.find((c) => c.slug === slug);
  const index = category ? category.projects.findIndex((p) => p.slug === projectSlug) : -1;
  if (!category || index === -1) return null;
  return { category, project: category.projects[index], index };
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug, project: projectSlug } = await params;
  const found = find(slug, projectSlug);
  if (!found) return {};
  const { category, project } = found;
  const url = `/work/${category.slug}/${project.slug}`;
  const og = ogImageFor(projectFolder(category, project));
  const description = `${project.intro} ${category.title} photography by ${site.name}.`;
  return {
    title: `${project.title} — ${category.title}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${project.title} — ${site.legalName}`,
      description,
      url,
      images: og ? [{ url: og, width: 1200, height: 630, alt: project.title }] : undefined,
    },
  };
}

export default async function ProjectPage({ params }: Params) {
  const { slug, project: projectSlug } = await params;
  const found = find(slug, projectSlug);
  if (!found) notFound();
  const { category, project, index } = found;
  const photos = projectPhotos(category, project);
  const meta = projectMeta(project);

  // Next project in this category; after the last one, the next category.
  const nextProject = category.projects[index + 1];
  const nextCategory = categories[(categories.indexOf(category) + 1) % categories.length];
  const next = nextProject
    ? { href: `/work/${category.slug}/${nextProject.slug}`, label: "Next project", title: nextProject.title }
    : { href: `/work/${nextCategory.slug}`, label: "Next category", title: nextCategory.title };

  return (
    <article className="project">
      <header className="page-head">
        <p className="label">
          <Link href={`/work/${category.slug}`} className="crumb">
            {category.title}
          </Link>{" "}
          — {String(index + 1).padStart(2, "0")} / {String(category.projects.length).padStart(2, "0")}
        </p>
        <h1 className="display">{project.title}</h1>
        <p className="page-head__intro">{project.intro}</p>
        <p className="label page-head__count">
          {meta && `${meta} · `}
          {photos.length} photographs
        </p>
      </header>

      {photos.length > 0 ? (
        <Gallery photos={photos} title={project.title} />
      ) : (
        <p className="empty">New work coming soon.</p>
      )}

      <nav className="next" aria-label={next.label}>
        <Link href={next.href}>
          <span className="label">{next.label}</span>
          <span className="next__title">{next.title}</span>
        </Link>
        <p className="next__actions">
          <Link href={`/work/${category.slug}`} className="cta cta--quiet">
            All {category.title.toLowerCase()}
          </Link>
          <Link href="/contact" className="cta">
            Enquire about a similar project
          </Link>
        </p>
      </nav>
    </article>
  );
}
