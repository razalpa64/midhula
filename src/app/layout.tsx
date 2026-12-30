import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Midhula Farm Hut — The Colourful World of Ornamental Fish · Thrissur, Kerala",
  description:
    "Farm-bred fancy guppies, platies, cichlids, swordtails, bettas, freshwater shrimp, and live Moina & Artemia cultures from Midhula Farm Hut in Nooluvally, Chembuchira, Thrissur, Kerala. Oxygen-packed all-India delivery. Enquire on WhatsApp.",
  icons: {
    icon: "/images/brand/logo-transparent.png",
    apple: "/images/brand/logo.png",
  },
  keywords: [
    "Midhula Farm Hut",
    "ornamental fish farm Thrissur",
    "Kerala fish farm",
    "live ornamental fish India",
    "fancy guppies Thrissur",
    "Chembuchira aquarium fish",
    "Moina culture",
    "Artemia hatching",
    "Polar Blue Parrot cichlid",
  ],
  openGraph: {
    title: "Midhula Farm Hut — The Colourful World of Ornamental Fish",
    description:
      "Farm-bred ornamental fish, freshwater shrimp, and live fish feeds from Nooluvally, Chembuchira, Thrissur, Kerala. Enquire on WhatsApp for current availability.",
    type: "website",
    locale: "en_IN",
    siteName: "Midhula Farm Hut",
    images: [
      {
        url: "/images/generated/hero-v2-guppies.jpg",
        width: 1200,
        height: 675,
        alt: "Midhula Farm Hut ornamental fish showcase",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Midhula Farm Hut | Thrissur, Kerala",
    description:
      "Discover ornamental fish varieties, live feeds, and Malayalam breeding guides from Midhula Farm Hut in Thrissur, Kerala.",
    images: ["/images/generated/hero-v2-guppies.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#06080d" />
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
      <body className="min-h-full bg-abyss text-cream antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <div className="noise-layer" aria-hidden="true" />
      </body>
    </html>
  );
}
