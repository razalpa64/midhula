"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "./ui";

// Light entrance used for section copy. Opacity and a short rise only: no blur, so it stays cheap
// on phones. Runs once per element. Reduced-motion users get opacity only (see PublicShell).
export function FadeUp({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
