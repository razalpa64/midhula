import type { Metadata, Viewport } from "next";
import { CartProvider } from "@/components/CartProvider";
import { BRAND_INFO } from "@/data/farmData";
import { SITE_URL } from "@/lib/site";
import { clip, jsonLd } from "@/lib/seo";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

const SITE_DESCRIPTION =
  "Farm-bred guppies, swordtails, platies, bettas, zebra danios, shrimp and live fish feeds from Midhula Farm Hut, Nooluvally, Chembuchira, Thrissur, Kerala. Enquire on WhatsApp for current batches.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Midhula Farm Hut",
  title: {
    default: "Midhula Farm Hut — Farm-bred ornamental fish · Thrissur, Kerala",
    template: "%s · Midhula Farm Hut",
  },
  // Each page sets its own canonical. Do not set one here, or every page would point at "/".
  formatDetection: { telephone: true, email: true, address: false },
  description: clip(SITE_DESCRIPTION),
  icons: {
    icon: "/images/brand/logo-transparent.png",
    apple: "/images/brand/logo.png",
  },
  openGraph: {
    title: "Midhula Farm Hut — Farm-bred ornamental fish",
    description:
      "Farm-bred ornamental fish, freshwater shrimp, and live fish feeds from Nooluvally, Chembuchira, Thrissur, Kerala.",
    type: "website",
    locale: "en_IN",
    siteName: "Midhula Farm Hut",
    images: [
      {
        url: "/images/generated/hero-wander.jpg",
        width: 1600,
        height: 898,
        alt: "Midhula Farm Hut ponds in Kerala",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Midhula Farm Hut — Farm-bred ornamental fish",
    description:
      "Farm-bred ornamental fish, freshwater shrimp, and live fish feeds from Nooluvally, Chembuchira, Thrissur, Kerala.",
    images: ["/images/generated/hero-wander.jpg"],
  },
};

// Business and website facts, all taken from BRAND_INFO. No ratings, reviews, hours or coordinates are
// claimed, because none are supplied. Add geo coordinates and opening hours from the Google Business Profile once confirmed.
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#organization`,
  name: BRAND_INFO.name,
  description:
    "Ornamental fish farm and live fish feeds in Nooluvally, Chembuchira, Thrissur, Kerala. Enquiries and dispatch are confirmed on WhatsApp.",
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand/logo.png`,
  image: `${SITE_URL}/images/brand/logo.png`,
  email: BRAND_INFO.email,
  telephone: "+918129120437",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Nooluvally, Mupliyam–Chembuchira Road, Chembuchira",
    addressLocality: "Thrissur",
    addressRegion: "Kerala",
    postalCode: "680684",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "State", name: "Kerala" },
    { "@type": "Country", name: "India" },
  ],
  hasMap: BRAND_INFO.googleMapsUrl,
  sameAs: [
    BRAND_INFO.googleBusinessUrl,
    BRAND_INFO.social.youtube.url,
    BRAND_INFO.social.instagram.url,
    BRAND_INFO.social.facebook.url,
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: BRAND_INFO.name,
  url: SITE_URL,
  inLanguage: "en-IN",
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

// Runs before first paint. Reads the saved choice and adds the "dark" class to <html>. Light by default.
const THEME_SCRIPT = `(function(){try{if(window.localStorage.getItem("midhula-theme")==="dark"){document.documentElement.classList.add("dark");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content","#111111");}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,700&family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600;700&family=Noto+Sans+Malayalam:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full bg-canvas text-ink antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd([businessJsonLd, websiteJsonLd]) }}
        />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
