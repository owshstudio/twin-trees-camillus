import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";

const siteUrl = "https://twin-trees-camillus.vercel.app";

export const metadata: Metadata = {
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/icon.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/apple-icon.png", sizes: "180x180" },
  },
  title: "Twin Trees Camillus - Syracuse Style Pizza Since 1957",
  description:
    "Twin Trees Camillus serves Original Syracuse Style pizza, wings, burgers & subs. Family owned since 1957. Order online or call 315-530-1947.",
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Twin Trees Camillus - Syracuse Style Pizza Since 1957",
    description:
      "Twin Trees Camillus serves Original Syracuse Style pizza, wings, burgers & subs. Family owned since 1957. Order online or call 315-530-1947.",
    url: siteUrl,
    type: "website",
    locale: "en_US",
    siteName: "Twin Trees Camillus",
    images: [
      {
        url: "/images/storefront.jpg",
        width: 1200,
        height: 630,
        alt: "Twin Trees Camillus restaurant storefront",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Twin Trees Camillus - Syracuse Style Pizza Since 1957",
    description:
      "Twin Trees Camillus serves Original Syracuse Style pizza, wings, burgers & subs. Family owned since 1957. Order online or call 315-530-1947.",
    images: ["/images/storefront.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  "@id": `${siteUrl}/#restaurant`,
  name: "Twin Trees Camillus",
  description:
    "Twin Trees Camillus serves Original Syracuse Style pizza, wings, burgers and subs. Ross family owned and operated since 1957. Takeout and delivery.",
  image: [
    `${siteUrl}/images/storefront.jpg`,
    `${siteUrl}/images/pizza-bg.jpg`,
  ],
  logo: `${siteUrl}/images/twin-trees-icon.svg`,
  url: siteUrl,
  telephone: "+1-315-530-1947",
  address: {
    "@type": "PostalAddress",
    streetAddress: "5401 West Genesee Street",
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
  servesCuisine: ["Pizza", "Italian", "American"],
  priceRange: "$$",
  hasMenu: {
    "@type": "Menu",
    url: `${siteUrl}/menu`,
    hasMenuSection: [
      { "@type": "MenuSection", name: "Pizza" },
      { "@type": "MenuSection", name: "Burgers" },
      { "@type": "MenuSection", name: "Sandwiches" },
      { "@type": "MenuSection", name: "Philly Subs" },
      { "@type": "MenuSection", name: "Appetizers" },
      { "@type": "MenuSection", name: "Salads" },
    ],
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
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.0",
    reviewCount: "249",
    bestRating: "5",
  },
  review: [
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Sara Bertelli" },
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "Always have great food here! Been many times and have never been disappointed. The location is very clean and staff is always friendly.",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Kevin Lucas Art" },
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "Great pizza! Ordered a pie and wings. Came on time and hot. Decent prices. I've also gone into the location before and it's super clean and organized.",
    },
    {
      "@type": "Review",
      author: { "@type": "Person", name: "Niko Mintenko" },
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: "Great local pie shop serving up some absolute gems. Craving pasta and pie? Grab the Chicken Rigatz pizza — it's delicious!! Lovely staff and tasty grub.",
    },
  ],
  potentialAction: {
    "@type": "OrderAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: "https://www.ttpizzacamillus.com/services-2",
      actionPlatform: [
        "http://schema.org/DesktopWebPlatform",
        "http://schema.org/MobileWebPlatform",
      ],
    },
    deliveryMethod: ["http://purl.org/goodrelations/v1#DeliveryModePickUp"],
  },
  areaServed: [
    { "@type": "City", name: "Camillus", containedInPlace: { "@type": "State", name: "New York" } },
    { "@type": "City", name: "Syracuse", containedInPlace: { "@type": "State", name: "New York" } },
    { "@type": "City", name: "Fairmount", containedInPlace: { "@type": "State", name: "New York" } },
    { "@type": "City", name: "Solvay", containedInPlace: { "@type": "State", name: "New York" } },
  ],
  foundingDate: "1957",
  founder: {
    "@type": "Person",
    name: "Ross Family",
  },
  sameAs: [
    "https://www.facebook.com/TwinTrees5401",
  ],
  acceptsReservations: false,
  paymentAccepted: "Cash, Credit Card",
  currenciesAccepted: "USD",
};

function FayettevilleBanner() {
  return (
    <div className="bg-deep-red text-cream text-center text-sm py-2 px-4">
      <a
        href="https://twin-trees-fayetteville.vercel.app"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-gold transition-colors"
      >
        Visit Our Fayetteville Location &rarr; 104 Highbridge St, Fayetteville, NY |
        315-632-4777
      </a>
    </div>
  );
}

function Navigation() {
  return (
    <nav className="bg-charcoal/95 backdrop-blur-sm border-b border-gold/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/images/twin-trees-icon.svg"
              alt="Twin Trees"
              width={40}
              height={46}
              className="w-10 h-12 object-contain"
            />
            <div className="hidden sm:block">
              <span className="text-xl font-bold text-cream tracking-wide font-[family-name:var(--font-heading)]">
                Twin Trees
              </span>
              <span className="text-xl text-cream/40 font-light mx-2">|</span>
              <span className="text-xl text-gold font-bold font-[family-name:var(--font-heading)]">
                Camillus
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-7 text-base whitespace-nowrap">
            <Link
              href="/menu"
              className="text-cream/80 hover:text-gold transition-colors font-medium"
            >
              Menu
            </Link>
            <Link
              href="/location"
              className="text-cream/80 hover:text-gold transition-colors font-medium"
            >
              Location
            </Link>
            <Link
              href="/gallery"
              className="text-cream/80 hover:text-gold transition-colors font-medium"
            >
              Gallery
            </Link>
            <Link
              href="/about"
              className="text-cream/80 hover:text-gold transition-colors font-medium"
            >
              About
            </Link>
            <Link
              href="/contact"
              className="text-cream/80 hover:text-gold transition-colors font-medium"
            >
              Contact
            </Link>
            <span className="text-cream/50">|</span>
            <a
              href="tel:315-530-1947"
              className="text-gold hover:text-gold-light transition-colors font-semibold"
            >
              315-530-1947
            </a>
            <a
              href="https://www.ttpizzacamillus.com/services-2"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-deep-red hover:bg-deep-red-light text-cream px-5 py-2.5 rounded font-semibold transition-colors"
            >
              Order Online
            </a>
          </div>

          <details className="lg:hidden relative group">
            <summary className="list-none cursor-pointer p-2 text-cream">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </summary>
            <div className="absolute right-0 top-full mt-2 bg-charcoal-light border border-gold/10 rounded-lg shadow-xl py-2 w-56 z-50">
              <Link
                href="/menu"
                className="block px-4 py-2.5 text-cream/80 hover:text-gold hover:bg-deep-red/10"
              >
                Menu
              </Link>
              <Link
                href="/location"
                className="block px-4 py-2.5 text-cream/80 hover:text-gold hover:bg-deep-red/10"
              >
                Location
              </Link>
              <Link
                href="/gallery"
                className="block px-4 py-2.5 text-cream/80 hover:text-gold hover:bg-deep-red/10"
              >
                Gallery
              </Link>
              <Link
                href="/about"
                className="block px-4 py-2.5 text-cream/80 hover:text-gold hover:bg-deep-red/10"
              >
                About
              </Link>
              <Link
                href="/contact"
                className="block px-4 py-2.5 text-cream/80 hover:text-gold hover:bg-deep-red/10"
              >
                Contact
              </Link>
              <div className="border-t border-gold/10 mt-2 pt-2 px-4">
                <a
                  href="tel:315-530-1947"
                  className="block py-2.5 text-gold font-semibold hover:text-gold-light transition-colors"
                >
                  315-530-1947
                </a>
              </div>
              <div className="px-4 pb-2">
                <a
                  href="https://www.ttpizzacamillus.com/services-2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-center bg-deep-red hover:bg-deep-red-light text-cream px-4 py-2.5 rounded font-semibold transition-colors"
                >
                  Order Online
                </a>
              </div>
            </div>
          </details>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal border-t border-gold/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/images/twin-trees-icon.svg"
                alt="Twin Trees Logo"
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
              />
              <span className="text-xl font-bold text-cream font-[family-name:var(--font-heading)]">
                Twin Trees
              </span>
            </div>
            <p className="text-cream/60 text-sm leading-relaxed">
              Ross family owned since 1957. Three generations of Original
              Syracuse Style pizza.
            </p>
          </div>

          <div>
            <h3 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/menu"
                  className="text-cream/60 hover:text-gold transition-colors"
                >
                  Full Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/order"
                  className="text-cream/60 hover:text-gold transition-colors"
                >
                  Order Online
                </Link>
              </li>
              <li>
                <Link
                  href="/location"
                  className="text-cream/60 hover:text-gold transition-colors"
                >
                  Location &amp; Hours
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  className="text-cream/60 hover:text-gold transition-colors"
                >
                  Gallery
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-cream/60 hover:text-gold transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-cream/60 hover:text-gold transition-colors"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">
              Connect
            </h3>
            <div className="flex gap-4 mb-6">
              <a
                href="https://www.facebook.com/TwinTrees5401"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/60 hover:text-gold transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
            </div>
            <p className="text-cream/50 text-sm">
              5401 W Genesee St<br />
              Camillus, NY 13031
            </p>
            <a
              href="tel:315-530-1947"
              className="text-gold text-sm hover:text-gold-light transition-colors"
            >
              315-530-1947
            </a>
          </div>

          <div>
            <h3 className="text-gold font-semibold mb-4 text-sm uppercase tracking-wider">
              Other Location
            </h3>
            <a
              href="https://twin-trees-fayetteville.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 bg-charcoal-light rounded-lg border border-gold/10 hover:border-gold/30 transition-all group"
            >
              <p className="text-cream font-semibold group-hover:text-gold transition-colors text-sm">
                Twin Trees Fayetteville
              </p>
              <p className="text-cream/50 text-xs mt-1">
                104 Highbridge St, Fayetteville, NY
              </p>
              <p className="text-cream/50 text-xs">315-632-4777</p>
            </a>
          </div>
        </div>

        <div className="border-t border-gold/10 mt-12 pt-8 text-center text-cream/50 text-xs">
          <p>&copy; 2026 Twin Trees Camillus. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Lato:wght@300;400;700;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,800;1,400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased">
        <FayettevilleBanner />
        <Navigation />
        {children}
        <Footer />
      </body>
    </html>
  );
}
