import type { ReactNode } from "react";

// Soft fade between pages. Opacity only, so fixed and sticky elements keep their positions.
// The global reduced-motion rule in globals.css turns this off for users who ask for less motion.
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
