"use client";

import { useState } from "react";
import { FAQS } from "@/data/farmData";

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="px-4 py-12 md:px-8 md:py-16">
      <div className="mx-auto max-w-[760px]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted">FAQ</p>
        <h2 className="mt-2 font-display text-[1.65rem] font-extrabold tracking-tight md:text-3xl">
          Things you might ask
        </h2>
        <div className="mt-8 divide-y divide-line border-y border-line">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full min-h-14 items-center justify-between gap-4 py-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-[15px] font-bold md:text-base">{item.q}</span>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-line text-lg leading-none">
                    {isOpen ? "–" : "+"}
                  </span>
                </button>
                {isOpen ? (
                  <p className="pb-5 text-[14px] leading-relaxed text-muted md:text-[15px]">{item.a}</p>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
