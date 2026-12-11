import Link from "next/link";
import { categories, site } from "@/site.config";
import { roman } from "@/lib/site";
import { MobileMenu } from "./MobileMenu";
import { RomeClock } from "./RomeClock";
import { NavLink } from "./NavLink";

const work = categories.map((c, i) => ({ href: `/work/${c.slug}`, label: c.title, numeral: roman(i + 1) }));
const pages = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="header__inner">
        <div className="header__brand">
          <Link href="/" className="wordmark" aria-label={`${site.name} — home`}>
            {site.name}
          </Link>
          <RomeClock />
        </div>
        <nav className="header__nav" aria-label="Main">
          <span className="label header__group" aria-hidden="true">
            Work
          </span>
          <ul>
            {work.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
          <span className="header__divider" aria-hidden="true" />
          <ul>
            {pages.map((item) => (
              <li key={item.href}>
                <NavLink href={item.href}>{item.label}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <MobileMenu work={work} pages={pages} footnote={site.location.line} />
      </div>
    </header>
  );
}
