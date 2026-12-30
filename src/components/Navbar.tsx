"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useState } from "react";
import { BRAND_INFO } from "@/data/farmData";
import { useSmoothScroll } from "./SmoothScroll";
import { EASE, IconBag, IconClose, IconMenu, IconSearch, IconWhatsApp } from "./ui";

const LINKS = [
  { label: "Shop", href: "#collection" },
  { label: "Why", href: "#why" },
  { label: "Farm", href: "#farm" },
  { label: "Guides", href: "#guides" },
  { label: "Story", href: "#story" },
];

export function Navbar({
  selectedCount,
  onOpenEnquiryList,
}: {
  selectedCount: number;
  onOpenEnquiryList: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const lenis = useSmoothScroll();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  const go = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (!el) return;
    if (lenis) {
      lenis.scrollTo(el as HTMLElement, { offset: -64, duration: 1.3 });
    } else {
      (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <motion.header
      initial={{ y: -90, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
      className={`fixed inset-x-0 top-0 z-[60] transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-abyss/70 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-3.5 md:px-8">
        <button
          onClick={() => go("#top")}
          className="flex items-center gap-3"
          aria-label="Midhula Farm Hut — back to top"
        >
          <span className="relative size-10 overflow-hidden rounded-full border border-line bg-moss">
            <img
              src="/images/brand/logo-transparent.png"
              alt=""
              className="h-full w-full object-cover"
            />
          </span>
          <span className="text-left leading-none">
            <span className="block font-display text-sm font-extrabold uppercase tracking-[0.06em]">
              Midhula
            </span>
            <span className="mt-1 block font-mono text-[9px] uppercase tracking-[0.32em] text-fog">
              Farm Hut
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => go(link.href)}
              className="group relative font-mono text-[11px] uppercase tracking-[0.22em] text-fog transition-colors duration-300 hover:text-cream"
            >
              {link.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-lime transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => {
              go("#collection");
              window.setTimeout(() => document.getElementById("shop-search")?.focus(), 400);
            }}
            aria-label="Search the shop"
            className="hidden size-10 place-items-center rounded-full border border-line text-fog transition-colors hover:border-lime/60 hover:text-lime md:grid"
          >
            <IconSearch className="size-4" />
          </button>
          <button
            onClick={onOpenEnquiryList}
            data-cursor="Bag"
            className="relative flex items-center gap-2 rounded-full border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 hover:border-lime/60 hover:text-lime"
          >
            <IconBag className="size-3.5" />
            Bag
            <span className="grid size-5 place-items-center rounded-full bg-lime font-display text-[10px] font-bold text-abyss">
              {selectedCount}
            </span>
          </button>
          <a
            href={BRAND_INFO.defaultWhatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 rounded-full bg-lime px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-abyss transition-transform duration-300 hover:scale-105 md:flex"
          >
            <IconWhatsApp className="size-3.5" />
            WhatsApp
          </a>
          <button
            className="grid size-10 place-items-center rounded-full border border-line lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <IconMenu className="size-4" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[70] flex flex-col bg-abyss/95 backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0, clipPath: "circle(0% at 88% 4%)" }}
            animate={{ opacity: 1, clipPath: "circle(140% at 88% 4%)" }}
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            <div className="flex items-center justify-between px-5 py-3.5">
              <span className="flex items-center gap-3">
                <span className="relative size-10 overflow-hidden rounded-full border border-line bg-moss">
                  <img
                    src="/images/brand/logo-transparent.png"
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </span>
                <span className="font-display text-sm font-extrabold uppercase tracking-[0.06em]">
                  Midhula
                </span>
              </span>
              <button
                onClick={() => setOpen(false)}
                className="grid size-10 place-items-center rounded-full border border-line"
                aria-label="Close menu"
              >
                <IconClose className="size-4" />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center gap-2 px-8" aria-label="Mobile">
              {[...LINKS, { label: "Contact", href: "#contact" }].map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.5, ease: EASE }}
                  onClick={() => go(link.href)}
                  className="group flex items-baseline gap-4 border-b border-line py-4 text-left"
                >
                  <span className="font-mono text-[10px] text-lime">0{i + 1}</span>
                  <span className="font-display text-4xl font-black uppercase tracking-tight text-cream transition-colors group-hover:text-lime">
                    {link.label}
                  </span>
                </motion.button>
              ))}
            </nav>
            <div className="px-8 pb-10">
              <a
                href={BRAND_INFO.defaultWhatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 rounded-full bg-lime py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-abyss"
              >
                <IconWhatsApp className="size-4" /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
