import type { Metadata } from "next";

// Internal catalogue tool. Not for search engines.
export const metadata: Metadata = {
  title: "Catalogue admin",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
