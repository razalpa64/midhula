import type { Metadata } from "next";
import { Noto_Sans_Malayalam } from "next/font/google";
import "./globals.css";

const notoSansMalayalam = Noto_Sans_Malayalam({
  subsets: ["malayalam"],
  weight: ["400", "500", "600"],
  variable: "--font-malayalam",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Midhula Farm Hut — Ornamental Fish Farm in Thrissur, Kerala",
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
      className={`${notoSansMalayalam.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400..600&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[var(--page-bg)] text-[var(--text-main)] selection:bg-[#d0ff71] selection:text-[#0b0d0c]">
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem('mfh-theme')==='dark'){document.documentElement.classList.add('dark');}}catch(e){}`,
          }}
        />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
