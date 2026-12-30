"use client";

import { animate, motion } from "motion/react";
import { useEffect, useState } from "react";
import { EASE, EASE_CINEMATIC, IconFish } from "./ui";

export function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 1.8,
      ease: EASE_CINEMATIC,
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => onDone(),
    });
    return () => controls.stop();
  }, [onDone]);

  return (
    <motion.div
      className="fixed inset-0 z-[120] flex flex-col justify-between bg-abyss px-6 py-8 md:px-12"
      exit={{ y: "-100%" }}
      transition={{ duration: 0.9, ease: EASE_CINEMATIC }}
      role="status"
      aria-label="Loading Midhula Farm Hut"
    >
      <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.28em] text-fog">
        <span>Midhula Farm Hut</span>
        <span className="hidden sm:block">Nooluvally · Thrissur</span>
      </div>

      <div className="flex items-center justify-center gap-5">
        <motion.div
          initial={{ scale: 0, rotate: -40 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          className="text-lime"
        >
          <IconFish className="size-12 md:size-16" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.35 }}
          className="font-display text-2xl font-black uppercase leading-none tracking-tight md:text-4xl"
        >
          Breeding <span className="font-serif italic font-normal normal-case text-lime">colour</span>
          <span className="block">since day one</span>
        </motion.div>
      </div>

      <div className="flex items-end justify-between gap-6">
        <div className="relative h-px w-full max-w-xs overflow-hidden bg-line">
          <div
            className="absolute inset-0 origin-left bg-lime"
            style={{ transform: `scaleX(${count / 100})` }}
          />
        </div>
        <div className="font-display text-7xl font-black leading-none text-lime tabular-nums md:text-9xl">
          {count}
          <span className="text-outline ml-2 text-3xl md:text-5xl">%</span>
        </div>
      </div>
    </motion.div>
  );
}
