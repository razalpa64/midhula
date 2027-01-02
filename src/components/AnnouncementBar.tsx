"use client";

import { REVIEW_STATS } from "@/data/farmData";

export function AnnouncementBar() {
  return (
    <div className="hidden bg-abyss px-3 py-2 text-center text-[11px] font-semibold leading-snug text-white md:block md:text-xs">
      Farm-bred in Thrissur · Google {REVIEW_STATS.google} · Live batch confirmed on WhatsApp
    </div>
  );
}
