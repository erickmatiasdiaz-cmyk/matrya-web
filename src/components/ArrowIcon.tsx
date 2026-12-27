type ArrowDirection = "up-right" | "right" | "down" | "up" | "left";

const paths: Record<ArrowDirection, string> = {
  "up-right": "M5 19 19 5M8 5h11v11",
  right: "M4 12h15M13 6l6 6-6 6",
  down: "M12 4v15M6 13l6 6 6-6",
  up: "M12 20V5M6 11l6-6 6 6",
  left: "M20 12H5m6-6-6 6 6 6",
};

export default function ArrowIcon({ direction = "up-right", className = "" }: { direction?: ArrowDirection; className?: string }) {
  return (
    <svg className={`arrow-icon ${className}`.trim()} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={paths[direction]} />
    </svg>
  );
}
