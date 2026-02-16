import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const lato = Lato({
  variable: "--font-lato",
  weight: ["300", "400", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Twin Trees Camillus | Original Syracuse Style Pizza Since 1957",
  description:
    "Twin Trees Camillus serves Original Syracuse Style pizza, burgers, subs, and more. Family owned by Dan and Jessica Ross. Order online or visit us at 5401 West Genesee St, Camillus, NY 13031.",
  keywords: [
    "Twin Trees",
    "Camillus pizza",
    "Syracuse pizza",
    "Original Syracuse Style",
    "pizza delivery Camillus NY",
    "Twin Trees Camillus",
  ],
  openGraph: {
    title: "Twin Trees Camillus | Original Syracuse Style Pizza Since 1957",
    description:
      "Family-owned since 1957. Serving Original Syracuse Style pizza, burgers, subs and more in Camillus, NY.",
    url: "https://twin-trees-camillus.vercel.app",
    siteName: "Twin Trees Camillus",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Twin Trees Camillus | Original Syracuse Style Pizza",
    description:
      "Family-owned since 1957. Original Syracuse Style pizza in Camillus, NY.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Twin Trees Camillus",
  description:
    "Original Syracuse Style pizza restaurant, family-owned since 1957. Owned and operated by Dan and Jessica Ross.",
  url: "https://twin-trees-camillus.vercel.app",
  telephone: "+1-315-530-1947",
  address: {
    "@type": "PostalAddress",
    streetAddress: "5401 West Genesee St",
    addressLocality: "Camillus",
    addressRegion: "NY",
    postalCode: "13031",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.0396,
    longitude: -76.2191,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
      opens: "11:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Friday", "Saturday"],
      opens: "11:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "12:00",
      closes: "21:00",
    },
  ],
  servesCuisine: ["Pizza", "Italian", "American"],
  priceRange: "$$",
  sameAs: ["https://www.facebook.com/TwinTrees5401"],
  hasMenu: {
    "@type": "Menu",
    url: "https://twin-trees-camillus.vercel.app/menu",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${lato.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-[family-name:var(--font-lato)] antialiased">
        {children}
      </body>
    </html>
  );
}
