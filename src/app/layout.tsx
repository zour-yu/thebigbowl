import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import {
  LUNCH_MENU_ITEMS,
  RESTAURANT_INFO,
  type MenuCategory,
} from "@/data/restaurant";
import { SmoothScroll } from "@/components/SmoothScroll";
import "./globals.css";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://thebigbowl.vercel.app"
).replace(/\/$/, "");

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
  metadataBase: new URL(SITE_URL),
  title: "The Big Bowl | Family-Run Vietnamese Cuisine in Brighton",
  description:
    "Authentic, family-run Vietnamese restaurant at 54 Preston St, Brighton BN1 2HE. Recipes passed down through generations by Chris and Brandon Vu. Rated 4.6/5 across ~484 Google reviews.",
  alternates: {
    canonical: "/",
  },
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
    url: "/",
    siteName: "The Big Bowl",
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

const MENU_SECTION_ORDER: MenuCategory[] = [
  "Starters",
  "Pho",
  "Rice Dishes",
  "House Specials",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${SITE_URL}/#restaurant`,
  name: RESTAURANT_INFO.name,
  description: RESTAURANT_INFO.description,
  url: `${SITE_URL}/`,
  servesCuisine: ["Vietnamese"],
  priceRange: "£",
  image: [
    `${SITE_URL}/images/hero-spread.png`,
    `${SITE_URL}/images/interior.png`,
    `${SITE_URL}/images/storefront.png`,
  ],
  founder: [
    { "@type": "Person", name: "Chris Vu" },
    { "@type": "Person", name: "Brandon Vu" },
  ],
  areaServed: {
    "@type": "City",
    name: "Brighton",
  },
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
  hasMenu: {
    "@type": "Menu",
    name: `${RESTAURANT_INFO.name} — ${RESTAURANT_INFO.lunchSchedule.title}`,
    description: `${RESTAURANT_INFO.lunchSchedule.timing}. ${RESTAURANT_INFO.lunchSchedule.note}`,
    hasMenuSection: MENU_SECTION_ORDER.map((category) => ({
      "@type": "MenuSection",
      name: category,
      hasMenuItem: LUNCH_MENU_ITEMS.filter(
        (item) => item.category === category
      ).map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        description: item.description,
        ...(item.isVegFriendly
          ? { suitableForDiet: "https://schema.org/VegetarianDiet" }
          : {}),
        offers: {
          "@type": "Offer",
          price: item.price.replace(/[^0-9.]/g, ""),
          priceCurrency: "GBP",
        },
      })),
    })),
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
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
