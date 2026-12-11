import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, site } from "@/site.config";
import { ogImageFor, photosIn } from "@/lib/photos";
import { roman } from "@/lib/site";
import { Gallery } from "@/components/Gallery";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  const og = ogImageFor(category.folder);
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
  const photos = photosIn(category.folder);

  return (
    <article className="category">
      <header className="page-head">
        <p className="label">
          Work — {roman(index + 1)} / {roman(categories.length)}
        </p>
        <h1 className="display">{category.title}</h1>
        <p className="page-head__intro">{category.intro}</p>
        <p className="label page-head__count">
          {photos.length} photographs · {site.location.short}
        </p>
      </header>

      {photos.length > 0 ? (
        <Gallery photos={photos} title={category.title} />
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
