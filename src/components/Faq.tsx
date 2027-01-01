"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "./ui";
import { FAQS } from "@/data/farmData";
import { SectionHead } from "./SectionHead";

export function Faq({ preview = false }: { preview?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="px-3 py-6 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-[1180px] gap-6 md:grid-cols-12 md:gap-14">
        <div className="md:col-span-4">
          <SectionHead
            eyebrow="FAQ"
            title="Questions, answered plainly"
            note="Prices and dispatch are confirmed on WhatsApp before you pay."
            action={
              preview ? (
                <a
                  href="/faq"
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-white px-4 text-sm font-semibold text-navy md:hidden"
                >
                  All questions
                </a>
              ) : null
            }
          />
        </div>

        <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-white px-4 md:col-span-8 md:rounded-3xl md:px-7">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={preview && i > 3 ? "hidden md:block" : undefined}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full min-h-14 items-center justify-between gap-4 py-4 text-left md:py-5"
                  aria-expanded={isOpen}
                >
                  <span className="font-display text-[15px] font-bold md:text-[17px]">{item.q}</span>
                  <span
                    aria-hidden="true"
                    className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                      isOpen ? "rotate-45 bg-navy text-white" : "bg-soft text-navy"
                    }`}
                  >
                    <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M8 3v10M3 8h10" />
                    </svg>
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pr-10 text-[14px] leading-relaxed text-muted md:pb-6 md:text-[15px]">{item.a}</p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
