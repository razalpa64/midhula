// Thin torn edge between page sections. A navy strip hangs from the section
// above and its bottom edge softly tears into the section below. Decorative only.
export function SectionEdge() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative h-2 w-full overflow-hidden text-navy md:h-3">
      <svg
        viewBox="0 0 1440 12"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 h-full w-full"
        fill="currentColor"
      >
        <path d="M0 0 H1440 V10 Q1440 10 1395.0 9.5 T1350 9 Q1350 9 1275.0 10.5 T1200 12 Q1200 12 1095.0 10.5 T990 9 Q990 9 930.0 9.5 T870 10 Q870 10 780.0 11.0 T690 12 Q690 12 630.0 11.0 T570 10 Q570 10 465.0 10.0 T360 10 Q360 10 285.0 11.0 T210 12 Q210 12 105.0 12.0 T0 12 Z" />
      </svg>
    </div>
  );
}
