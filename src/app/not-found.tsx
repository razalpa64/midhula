import Link from "next/link";
import { PublicShell } from "@/components/PublicShell";

export default function NotFound() {
  return (
    <PublicShell>
      <main id="main-content" className="mx-auto max-w-[600px] px-4 py-16 text-center">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">404</p>
        <h1 className="mt-2 font-display text-3xl font-extrabold">That page is not in the farm list</h1>
        <p className="mt-3 text-sm text-muted">Go back to the shop — 120 listed products from Thrissur.</p>
        <Link href="/#shop" className="mt-6 inline-flex min-h-11 items-center rounded-full bg-navy px-6 text-sm font-semibold text-on-navy">
          Shop
        </Link>
      </main>
    </PublicShell>
  );
}
