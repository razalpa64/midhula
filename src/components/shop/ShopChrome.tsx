"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { IconSearch } from "../ui";

export function ShopChrome({
  initialQ = "",
  wishlistCount = 0,
}: {
  initialQ?: string;
  wishlistCount?: number;
}) {
  const router = useRouter();
  const [q, setQ] = useState(initialQ);

  const go = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (q.trim()) params.set("q", q.trim());
    router.push(`/shop${params.toString() ? `?${params}` : ""}`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/95 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center gap-3 px-4 py-3">
        <Link href="/" className="flex shrink-0 items-center gap-2">
          <img src="/images/brand/logo-transparent.png" alt="" className="size-8 rounded-full object-cover" />
          <span className="font-display text-sm font-extrabold tracking-tight">MIDHULA</span>
        </Link>
        <form onSubmit={go} className="relative min-w-0 flex-1">
          <IconSearch className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search the catalogue…"
            className="w-full rounded-full border border-line bg-soft py-2.5 pl-10 pr-4 text-sm outline-none focus:border-navy"
          />
        </form>
        <Link href="/shop/wishlist" className="hidden text-xs font-semibold sm:block">
          Wishlist{wishlistCount ? ` (${wishlistCount})` : ""}
        </Link>
        <Link href="/" className="text-xs font-semibold text-muted">
          Home
        </Link>
      </div>
    </header>
  );
}
