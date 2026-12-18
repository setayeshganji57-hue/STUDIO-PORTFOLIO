import Link from "next/link";
import { categories, site } from "@/site.config";
import { coordinates } from "@/lib/site";
import { ContactLinks } from "./ContactLinks";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__studio">
          <p className="footer__name">{site.legalName}</p>
          <p className="footer__based">
            Est. {site.founded} · {site.location.line}
          </p>
        </div>
        <ContactLinks className="footer__contact" />
        <nav className="footer__nav" aria-label="Footer">
          <ul>
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/work/${c.slug}`}>{c.title}</Link>
              </li>
            ))}
            <li>
              <Link href="/about">About</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="footer__base">
        <p className="label">
          {coordinates()} — {site.location.short}
        </p>
        <p className="label">
          © {year} {site.legalName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
