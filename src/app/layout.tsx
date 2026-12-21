import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  axes: ["SOFT", "opsz"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Midhula Farm Hut | Ornamental Fish Farm in Thrissur, Kerala",
  description:
    "Explore vibrant farm-bred guppies, platies, cichlids, swordtails, freshwater shrimp, and live fish feeds from Midhula Farm Hut in Nooluvally, Chembuchira, Thrissur, Kerala. Enquire directly on WhatsApp.",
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
        url: "/images/previews/hero-aquatic.jpg",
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
    images: ["/images/previews/hero-aquatic.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-cream text-ink selection:bg-coral/20 selection:text-teal-abyss">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
