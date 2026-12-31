// Torn divider between page sections. The navy band hangs from the section
// above and its bottom edge tears into the section below (same idea as the
// reference sketch, drawn in the site's navy). Decorative only.
export function SectionEdge() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-3.5 w-full overflow-hidden text-navy md:h-6">
      <svg
        viewBox="0 0 1440 24"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 h-full w-full"
        fill="currentColor"
      >
        <path d="M0 0 H1440 V12 L1392 19 L1344 19 L1272 19 L1236 22 L1212 22 L1188 22 L1164 16 L1128 22 L1056 10 L1020 22 L972 22 L948 22 L912 19 L864 13 L792 10 L756 10 L696 22 L624 10 L552 13 L528 22 L504 19 L432 10 L396 10 L336 19 L312 10 L276 22 L252 22 L204 10 L132 10 L108 24 L48 13 L0 12 Z" />
      </svg>
    </div>
  );
}
