"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { BRAND_INFO } from "@/data/farmData";
import { useCart } from "./CartProvider";
import { EnquiryDrawer } from "./EnquiryDrawer";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { SmoothScrollProvider, useSmoothScroll } from "./SmoothScroll";
import { IconBag, IconWhatsApp, ScrollProgress } from "./ui";
import { MotionConfig, motion } from "motion/react";

function scrollToId(id: string, lenis: ReturnType<typeof useSmoothScroll>) {
  const el = document.querySelector(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el as HTMLElement, { offset: -80, duration: 1.1 });
  else (el as HTMLElement).scrollIntoView({ behavior: "smooth" });
}

function ShellInner({
  children,
  onSearch,
  searchQuery,
}: {
  children: ReactNode;
  onSearch?: (query: string) => void;
  searchQuery?: string;
}) {
  const cart = useCart();
  const lenis = useSmoothScroll();
  const pathname = usePathname();
  const router = useRouter();
  const onHome = pathname === "/";

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && cart.drawerOpen) cart.setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cart]);

  const goShop = () => {
    cart.setDrawerOpen(false);
    if (onHome) {
      window.setTimeout(() => scrollToId("#shop", lenis), 40);
      return;
    }
    router.push("/#shop");
  };

  return (
    <MotionConfig reducedMotion="user">
    <div className="mx-auto min-h-screen max-w-[1280px] bg-page shadow-xl shadow-navy/5">
      <ScrollProgress />
      <Navbar
        selectedCount={cart.totalCount}
        onOpenEnquiryList={() => cart.setDrawerOpen(true)}
        onSearch={
          onSearch
            ? (query) => {
                onSearch(query);
                window.setTimeout(() => scrollToId("#shop", lenis), 40);
              }
            : undefined
        }
        onLiveSearch={onSearch}
        searchQuery={searchQuery}
      />
      {children}

      {cart.totalCount > 0 && !cart.drawerOpen ? (
        <div className="fixed bottom-5 left-1/2 z-[65] hidden w-[min(92vw,420px)] -translate-x-1/2 overflow-hidden rounded-full bg-navy text-white shadow-xl md:flex">
          <button
            type="button"
            onClick={() => cart.setDrawerOpen(true)}
            className="flex flex-1 items-center gap-3 px-5 py-3 text-left"
          >
            <IconBag className="size-5" />
            <motion.span
              key={cart.totalCount}
              initial={{ scale: 0.85, opacity: 0.7 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 16 }}
              className="inline-block text-sm font-semibold"
            >
              {cart.totalCount} in bag
            </motion.span>
          </button>
          <button
            type="button"
            onClick={() => cart.setDrawerOpen(true)}
            className="m-1.5 flex items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-navy"
          >
            <IconWhatsApp className="size-4" />
            Send enquiry on WhatsApp
          </button>
        </div>
      ) : null}

      {!cart.drawerOpen ? (
        <nav
          className="fixed inset-x-0 bottom-0 z-[65] border-t border-line bg-page/95 backdrop-blur-md md:hidden"
          aria-label="Mobile shortcuts"
        >
          <div className="grid grid-cols-3 px-2 pt-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={goShop}
              className="flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-navy"
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => cart.setDrawerOpen(true)}
              className="relative flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-navy"
            >
              <span className="flex items-center gap-1">
                <IconBag className="size-4" />
                Bag
              </span>
              {cart.totalCount > 0 ? (
                <motion.span
                  key={cart.totalCount}
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 480, damping: 15 }}
                  className="absolute right-[22%] top-1 grid min-w-4 place-items-center rounded-full bg-navy px-1 text-[9px] font-bold leading-4 text-white"
                >
                  {cart.totalCount}
                </motion.span>
              ) : null}
            </button>
            {cart.totalCount > 0 ? (
              <button
                type="button"
                onClick={() => cart.setDrawerOpen(true)}
                className="flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-navy"
              >
                <span className="flex items-center gap-1">
                  <IconWhatsApp className="size-4" />
                  Send enquiry on WhatsApp
                </span>
              </button>
            ) : (
              <a
                href={BRAND_INFO.defaultWhatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-12 flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-navy"
              >
                <span className="flex items-center gap-1">
                  <IconWhatsApp className="size-4" />
                  WhatsApp
                </span>
              </a>
            )}
          </div>
        </nav>
      ) : null}

      <Footer />

      <EnquiryDrawer
        selectedItems={cart.selectedItems}
        totalCount={cart.totalCount}
        listedTotal={cart.listedTotal}
        isOpen={cart.drawerOpen}
        toastDismissed={cart.toastDismissed}
        onDismissToast={cart.dismissToast}
        onClose={() => cart.setDrawerOpen(false)}
        onUpdateQty={cart.update}
        onRemoveItem={cart.remove}
        onClearAll={cart.clear}
        checkoutHref={cart.checkoutHref}
        onBrowseShop={goShop}
      />
    </div>
    </MotionConfig>
  );
}

export function PublicShell({
  children,
  onSearch,
  searchQuery,
}: {
  children: ReactNode;
  onSearch?: (query: string) => void;
  searchQuery?: string;
}) {
  return (
    <SmoothScrollProvider>
      <ShellInner onSearch={onSearch} searchQuery={searchQuery}>
        {children}
      </ShellInner>
    </SmoothScrollProvider>
  );
}
