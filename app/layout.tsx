import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";

import "./globals.css";
import { contact, openingHoursSpec, seo, site } from "@/lib/content";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["SOFT", "WONK"],
});

export const metadata: Metadata = {
  title: seo.title,
  description: seo.description,
  keywords: [...seo.keywords],
  openGraph: {
    title: seo.title,
    description: seo.description,
    type: "website",
    locale: "en_GB",
  },
};

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  name: site.practiceName,
  description: seo.description,
  slogan: site.tagline,
  telephone: [contact.phone, contact.phoneAlt],
  email: contact.email,
  hasMap: contact.googleMapsUrl,
  sameAs: [contact.facebookUrl],
  priceRange: "৳৳",
  foundingDate: String(site.established),
  address: {
    "@type": "PostalAddress",
    streetAddress: "House 11 (Ground Floor), Road 04, Nikunja-2",
    addressLocality: "Khilkhet, Dhaka",
    postalCode: "1229",
    addressCountry: "BD",
  },
  areaServed: seo.serviceAreas.map((name) => ({ "@type": "Place", name })),
  openingHoursSpecification: openingHoursSpec.map((spec) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: spec.days,
    opens: spec.opens,
    closes: spec.closes,
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${fraunces.variable}`}>
      <body
        id="top"
        className="relative min-h-screen bg-canvas text-body font-display overflow-x-hidden antialiased selection:bg-accent-soft/35 selection:text-ink"
      >
        <div className="page-bg" aria-hidden />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </body>
    </html>
  );
}
