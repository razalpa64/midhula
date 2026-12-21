interface WaterWaveDividerProps {
  fillClassName: string;
  className?: string;
  flip?: boolean;
}

export function WaterWaveDivider({
  fillClassName,
  className = "",
  flip = false,
}: WaterWaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none select-none pointer-events-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 56"
        preserveAspectRatio="none"
        className={`block w-full h-8 sm:h-12 ${fillClassName}`}
      >
        <path d="M0,28 C240,56 480,4 720,26 C960,48 1200,10 1440,30 L1440,56 L0,56 Z" />
      </svg>
    </div>
  );
}
