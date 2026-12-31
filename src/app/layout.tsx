import type { Metadata, Viewport } from "next";
import { CartProvider } from "@/components/CartProvider";
import { BRAND_INFO } from "@/data/farmData";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: "Midhula Farm Hut",
  title: {
    default: "Midhula Farm Hut — Farm-bred ornamental fish · Thrissur, Kerala",
    template: "%s · Midhula Farm Hut",
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true, address: false },
  description:
    "Farm-bred fancy guppies, platies, cichlids, swordtails, bettas, freshwater shrimp, and live Moina & Artemia cultures from Midhula Farm Hut in Nooluvally, Chembuchira, Thrissur, Kerala. Oxygen-packed all-India delivery. Enquire on WhatsApp.",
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
    url: "/",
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

// Organisation and website facts, taken from BRAND_INFO. No ratings or reviews are claimed.
const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: BRAND_INFO.name,
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand/logo.png`,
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
  sameAs: [BRAND_INFO.social.youtube.url],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: BRAND_INFO.name,
  url: SITE_URL,
  publisher: { "@id": `${SITE_URL}/#organization` },
  potentialAction: {
    "@type": "SearchAction",
    target: { "@type": "EntryPoint", urlTemplate: `${SITE_URL}/?q={search_term_string}` },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organisationJsonLd, websiteJsonLd]) }}
        />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
