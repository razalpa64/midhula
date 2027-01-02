"use client";

import { toggleWish, useWishlistIds } from "@/lib/clientLists";
import { motion } from "motion/react";
import { IconHeart } from "../ui";

// One heart for every product surface. Saved = filled heart on a navy disc, so it reads at a glance.
export function WishButton({
  id,
  name,
  className = "",
}: {
  id: string;
  name: string;
  className?: string;
}) {
  const saved = useWishlistIds().includes(id);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleWish(id);
      }}
      aria-pressed={saved}
      aria-label={`Save ${name} to wishlist`}
      title={saved ? "Saved to wishlist" : "Save to wishlist"}
      className={`grid size-9 place-items-center rounded-full border shadow-sm transition-[transform,background-color,color,border-color] duration-200 active:scale-90 md:size-10 ${
        saved
          ? "border-navy bg-navy text-on-navy"
          : "border-line bg-surface/95 text-muted hover:border-navy hover:text-navy"
      } ${className}`}
    >
      <motion.span
        key={String(saved)}
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 500, damping: 14 }}
        className="grid place-items-center"
      >
        <IconHeart filled={saved} className="size-4" />
      </motion.span>
    </button>
  );
}
