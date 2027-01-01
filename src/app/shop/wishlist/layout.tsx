import type { Metadata } from "next";

// Saved items live in this browser only, so there is nothing to index here.
export const metadata: Metadata = {
  title: "Wishlist",
  description: "Varieties you saved on this device.",
  robots: { index: false, follow: true },
};

export default function WishlistLayout({ children }: { children: React.ReactNode }) {
  return children;
}
