export function BrandMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" className="fill-pitch" />
      <g className="stroke-sunrise-glow" strokeWidth="3.5" strokeLinecap="round">
        <path d="M32 9v7M13 18l5 5M51 18l-5 5M6 37h7M51 37h7" />
      </g>
      <path d="M16 44a16 16 0 0 1 32 0z" className="fill-sunrise" />
      <rect x="8" y="44" width="48" height="5" rx="2.5" className="fill-pitch-foreground" />
      <rect x="16" y="53" width="32" height="4" rx="2" className="fill-pitch-foreground/60" />
    </svg>
  );
}
