"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE, IconWhatsApp } from "./ui";
import { BRAND_INFO, FAQS } from "@/data/farmData";
import { SectionHead } from "./SectionHead";

export function Faq({ preview = false }: { preview?: boolean }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" className="px-3 py-6 md:px-8 md:py-16">
      <div className="mx-auto grid max-w-[1180px] gap-6 md:grid-cols-12 md:gap-14">
        <div className="md:sticky md:top-28 md:col-span-4 md:self-start">
          <SectionHead
            eyebrow="FAQ"
            title="Questions, answered plainly"
            note="Prices and dispatch are confirmed on WhatsApp before you pay."
            action={
              preview ? (
                <a
                  href="/faq"
                  className="inline-flex min-h-11 items-center rounded-full border border-line bg-surface px-4 text-sm font-semibold text-navy transition-colors hover:bg-soft md:hidden"
                >
                  All questions
                </a>
              ) : null
            }
          />
          <div className="mt-8 hidden rounded-2xl border border-line bg-soft p-6 md:block">
            <p className="font-display text-[15px] font-bold text-navy">Still have a question?</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">
              Send the varieties you are looking at and your tank size. Opening the chat is not a confirmed order.
            </p>
            <a
              href={BRAND_INFO.defaultWhatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-navy px-5 text-sm font-semibold text-on-navy transition-colors hover:bg-navy/90"
            >
              <IconWhatsApp className="size-4" />
              Ask on WhatsApp
            </a>
          </div>
        </div>

        <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-surface px-4 md:col-span-8 md:rounded-3xl md:px-7">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            const buttonId = `${baseId}-q-${i}`;
            const panelId = `${baseId}-a-${i}`;
            return (
              <div key={item.q} className={preview && i > 3 ? "hidden md:block" : undefined}>
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group flex w-full min-h-14 items-center gap-3 py-4 text-left md:gap-5 md:py-5"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                >
                  <span
                    aria-hidden="true"
                    className={`w-5 shrink-0 font-mono text-[11px] tabular-nums transition-colors ${
                      isOpen ? "text-navy" : "text-muted"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`min-w-0 flex-1 font-display text-[15px] font-bold leading-snug transition-colors md:text-[17px] ${
                      isOpen ? "text-navy" : "text-ink group-hover:text-navy"
                    }`}
                  >
                    {item.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid size-8 shrink-0 place-items-center rounded-full transition-all duration-300 ${
                      isOpen ? "rotate-45 bg-navy text-on-navy" : "bg-soft text-navy group-hover:bg-line"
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
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 pl-8 pr-10 text-[14px] leading-relaxed text-muted md:pb-6 md:pl-10 md:text-[15px]">
                        {item.a}
                      </p>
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
