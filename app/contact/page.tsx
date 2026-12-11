import type { Metadata } from "next";
import { contact, site } from "@/site.config";
import { coordinates, links } from "@/lib/site";
import { ContactLinks } from "@/components/ContactLinks";
import { RomeClock } from "@/components/RomeClock";

export const metadata: Metadata = {
  title: "Contact",
  description: `Commission ${site.legalName}. ${site.location.line}. Email, phone, WhatsApp and Instagram.`,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <article className="contact">
      <header className="page-head">
        <p className="label">Contact</p>
        <h1 className="display">{contact.heading}</h1>
        <p className="page-head__intro">{contact.lead}</p>
      </header>
      <div className="contact__body">
        <div className="contact__primary">
          {links.email ? (
            <a href={links.email} className="contact__email">
              {site.email}
            </a>
          ) : (
            <span className="contact__email">{site.email}</span>
          )}
          <p className="contact__based">{site.location.line}</p>
          <p className="label">
            {coordinates()} · <RomeClock prefix="Local time in Rome" />
          </p>
        </div>
        <ContactLinks className="contact__list" />
      </div>
    </article>
  );
}
