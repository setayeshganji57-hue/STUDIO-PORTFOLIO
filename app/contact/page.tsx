import type { Metadata } from "next";
import { booking, contact, site } from "@/site.config";
import { coordinates, isFilled, links } from "@/lib/site";
import { BookCall } from "@/components/BookCall";
import { ContactLinks } from "@/components/ContactLinks";
import { RomeClock } from "@/components/RomeClock";

export const metadata: Metadata = {
  title: "Contact",
  description: `Book a free call with ${site.legalName}. ${site.location.line}. Email, phone and WhatsApp.`,
  alternates: { canonical: "/contact" },
};

const CALL_REQUEST = "Hello SS Studio, I'd like to book a free call about a project.";

export default function ContactPage() {
  // Until there's an online booking page, the free call is booked by WhatsApp or email.
  const whatsapp = links.whatsapp && `${links.whatsapp}?text=${encodeURIComponent(CALL_REQUEST)}`;
  const email = links.email && `${links.email}?subject=${encodeURIComponent("Free call")}&body=${encodeURIComponent(CALL_REQUEST)}`;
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
          <div className="contact__call">
            <h2 className="label">{booking.label}</h2>
            <p>{booking.note}</p>
            {isFilled(booking.url) ? (
              <BookCall />
            ) : (
              <>
                <p className="contact__call-how">Send us a message with a day and time that suits you, and we&apos;ll confirm.</p>
                <p className="contact__call-actions">
                  {whatsapp && (
                    <a href={whatsapp} className="cta" target="_blank" rel="noopener noreferrer">
                      Book on WhatsApp
                    </a>
                  )}
                  {email && (
                    <a href={email} className="cta cta--quiet">
                      Book by email
                    </a>
                  )}
                </p>
              </>
            )}
          </div>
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
