/** Custom ADSBYNJ wordmark: heavy, tight, slightly italic, with the signature stroke as a hover flourish. */
export function Wordmark({ className = "", size = 22, flourish = true }: { className?: string; size?: number; flourish?: boolean }) {
  return (
    <span className={`wm group/wm relative inline-flex items-center ${className}`} style={{ fontSize: size }} aria-label="ADSBYNJ">
      <span className="display inline-block" style={{ fontStyle: "italic", letterSpacing: "-0.06em", lineHeight: 1, transform: "skewX(-6deg)" }} aria-hidden="true">
        ADSBYNJ
      </span>
      {flourish && (
        <svg className="pointer-events-none absolute -right-[0.9em] -top-[0.45em] h-[0.8em] w-[1.6em] opacity-0 transition-all duration-500 [transition-timing-function:var(--ease)] group-hover/wm:opacity-100 group-hover/wm:translate-x-1" viewBox="0 0 80 40" fill="none" aria-hidden="true">
          <path d="M4 34 C 18 20, 24 10, 30 6 C 32 14, 28 24, 34 30 C 44 20, 52 10, 60 6 C 60 16, 56 26, 64 32 C 70 28, 74 26, 78 24" stroke="var(--red)" strokeWidth="5" strokeLinecap="round" />
        </svg>
      )}
    </span>
  )
}

/** The "A" with a red slash — the symbol version. */
export function Mark({ size = 36, bg = "var(--ink)", fg = "var(--cream)" }: { size?: number; bg?: string; fg?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="32" fill={bg} />
      <text x="33" y="45" textAnchor="middle" fontFamily="var(--font-display)" fontSize="38" fontStyle="italic" fill={fg}>A</text>
      <path d="M12 44 C 24 36, 40 28, 54 22" stroke="var(--red)" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}
