/** Geometric pond mark — not a cartoon mascot. Kept green. */
export function FrogMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <ellipse cx="16" cy="19" rx="11" ry="8.5" fill="currentColor" opacity="0.92" />
      <circle cx="10.5" cy="11" r="4.2" fill="currentColor" />
      <circle cx="21.5" cy="11" r="4.2" fill="currentColor" />
      <circle cx="10.5" cy="10.6" r="1.55" fill="var(--color-bg)" />
      <circle cx="21.5" cy="10.6" r="1.55" fill="var(--color-bg)" />
      <path d="M11 20.5c1.6 2 8.4 2 10 0" fill="none" stroke="var(--color-bg)" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}
