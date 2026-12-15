import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter_Tight } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { home, site } from "@/site.config";
import { isFilled, siteUrl } from "@/lib/site";
import { ogImageFor } from "@/lib/photos";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const defaultOg = ogImageFor(home.hero[0].wide.split("/")[0]);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${site.name} — Photographer in Rome, available across Europe`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.legalName }],
  openGraph: {
    type: "website",
    siteName: site.legalName,
    locale: "en_GB",
    images: defaultOg ? [{ url: defaultOg, width: 1200, height: 630, alt: site.legalName }] : undefined,
  },
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#faf8f4",
};

function structuredData() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteUrl()}/#studio`,
    name: site.legalName,
    alternateName: site.name,
    description: site.description,
    foundingDate: String(site.founded),
    founder: { "@type": "Person", name: site.founder },
    url: siteUrl(),
    image: defaultOg ? `${siteUrl()}${defaultOg}` : undefined,
    address: {
      "@type": "PostalAddress",
      addressLocality: site.location.city,
      addressRegion: "Lazio",
      addressCountry: site.location.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: site.location.latitude, longitude: site.location.longitude },
    areaServed: [
      { "@type": "City", name: "Rome" },
      { "@type": "Country", name: "Italy" },
      { "@type": "Place", name: "Europe" },
    ],
  };
  if (isFilled(site.email)) data.email = site.email;
  if (isFilled(site.phone)) data.telephone = site.phone;
  if (isFilled(site.instagram)) data.sameAs = [site.instagram];
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData() }} />
      </body>
    </html>
  );
}
