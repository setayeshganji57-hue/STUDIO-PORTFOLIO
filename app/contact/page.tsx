import type { Metadata } from "next";
import { booking, contact, site } from "@/site.config";
import { isFilled, links } from "@/lib/site";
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
        <section className="contact__call" aria-labelledby="call-heading">
          <h2 id="call-heading" className="contact__title">
            {booking.label}
          </h2>
          <p className="contact__text">
            {booking.note}
            {!isFilled(booking.url) && " Send us a day and time that suits you, and we'll confirm."}
          </p>
          <p className="contact__actions">
            {isFilled(booking.url) ? (
              <BookCall />
            ) : (
              <>
                {whatsapp && (
                  <a href={whatsapp} className="cta" target="_blank" rel="noopener noreferrer">
                    Book on WhatsApp
                  </a>
                )}
                {email && (
                  <a href={email} className="cta cta--outline">
                    Book by email
                  </a>
                )}
              </>
            )}
          </p>
        </section>
        <section className="contact__details" aria-labelledby="details-heading">
          <h2 id="details-heading" className="contact__title">
            Get in touch
          </h2>
          <ContactLinks className="contact__list">
            <div>
              <dt className="label">Studio</dt>
              <dd>{site.location.line}</dd>
            </div>
            <div>
              <dt className="label">Local time</dt>
              <dd>
                <RomeClock prefix="Rome" />
              </dd>
            </div>
          </ContactLinks>
        </section>
      </div>
    </article>
  );
}
