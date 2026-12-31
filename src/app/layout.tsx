import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { RESTAURANT_INFO } from "@/data/restaurant";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://thebigbowl.vercel.app"
  ),
  title: "The Big Bowl | Family-Run Vietnamese Cuisine in Brighton",
  description:
    "Authentic, family-run Vietnamese restaurant at 54 Preston St, Brighton BN1 2HE. Recipes passed down through generations by Chris and Brandon Vu. Rated 4.6/5 across ~484 Google reviews.",
  keywords: [
    "The Big Bowl Brighton",
    "Vietnamese restaurant Brighton",
    "Pho Preston Street Brighton",
    "BN1 2HE Vietnamese food",
    "family-run Vietnamese cuisine",
  ],
  openGraph: {
    title: "The Big Bowl — Vietnamese Cuisine, Brighton",
    description:
      "Family recipes passed down through generations by Chris and Brandon Vu at 54 Preston St, Brighton.",
    type: "website",
    locale: "en_GB",
    images: [
      {
        url: "/images/hero-spread.png",
        width: 1200,
        height: 900,
        alt: "Spread of Vietnamese pho bowls, curry rice, and fresh summer rolls at The Big Bowl Brighton",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Big Bowl — Vietnamese Cuisine, Brighton",
    description:
      "Family-run Vietnamese restaurant at 54 Preston St, Brighton BN1 2HE.",
    images: ["/images/hero-spread.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: RESTAURANT_INFO.name,
  description: RESTAURANT_INFO.description,
  servesCuisine: "Vietnamese",
  image: "/images/hero-spread.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: RESTAURANT_INFO.address.street,
    addressLocality: RESTAURANT_INFO.address.city,
    postalCode: RESTAURANT_INFO.address.postcode,
    addressCountry: "GB",
  },
  sameAs: [RESTAURANT_INFO.links.instagram, RESTAURANT_INFO.links.googleMaps],
  hasMap: RESTAURANT_INFO.links.googleMaps,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: String(RESTAURANT_INFO.rating.score),
    reviewCount: String(RESTAURANT_INFO.rating.reviewCount),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${fraunces.variable} ${plusJakartaSans.variable}`}
    >
      <body className="font-sans antialiased bg-cream text-ink">
        <SmoothScroll />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
