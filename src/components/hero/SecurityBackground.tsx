export function SecurityBackground() {
  return (
    <>
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="hero-radial-glow" aria-hidden="true" />

      {}
      <div className="hero-scanline animate-scanSweep hidden md:block" aria-hidden="true" />

      <svg
        className="absolute inset-0 w-full h-full opacity-[0.06] pointer-events-none hidden md:block text-accent"
        viewBox="0 0 800 500"
        fill="none"
        aria-hidden="true"
      >
        <path d="M40 90 L210 150 L360 70" stroke="currentColor" strokeWidth="1" />
        <path d="M210 150 L260 320" stroke="currentColor" strokeWidth="1" />
        <path d="M620 60 L720 140 L680 300" stroke="currentColor" strokeWidth="1" />
        <path d="M720 140 L800 110" stroke="currentColor" strokeWidth="1" />
        <circle cx="40" cy="90" r="2.5" fill="currentColor" />
        <circle cx="210" cy="150" r="2.5" fill="currentColor" />
        <circle cx="360" cy="70" r="2.5" fill="currentColor" />
        <circle cx="260" cy="320" r="2.5" fill="currentColor" />
        <circle cx="620" cy="60" r="2.5" fill="currentColor" />
        <circle cx="720" cy="140" r="2.5" fill="currentColor" />
        <circle cx="680" cy="300" r="2.5" fill="currentColor" />
        <circle cx="800" cy="110" r="2.5" fill="currentColor" />
      </svg>

      <span
        className="absolute bottom-5 right-6 hidden md:inline-block font-mono text-[10px] tracking-[0.2em] text-muted-dim/60"
        aria-hidden="true"
      >
        NODE · SECURE_CHANNEL
      </span>
    </>
  );
}
