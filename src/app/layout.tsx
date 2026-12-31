import type { Metadata, Viewport } from "next";
import { CartProvider } from "@/components/CartProvider";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: "Midhula Farm Hut — Farm-bred ornamental fish · Thrissur, Kerala",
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
    images: [
      {
        url: "/images/generated/hero-wander.jpg",
        width: 1200,
        height: 675,
        alt: "Midhula Farm Hut ponds in Kerala",
      },
    ],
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
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
