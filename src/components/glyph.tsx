import type { Service } from "@/data/services"

/** Hand-made line glyphs for the nine service cards — no icon library, no AI blobs. */
export function Glyph({ name, className = "" }: { name: Service["glyph"]; className?: string }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  const paths: Record<Service["glyph"], React.ReactNode> = {
    asterisk: <g {...p}><path d="M20 4v32M4 20h32M8.7 8.7l22.6 22.6M31.3 8.7L8.7 31.3" /></g>,
    layers: <g {...p}><path d="M20 5l16 8-16 8L4 13z" /><path d="M4 21l16 8 16-8M4 28l16 8 16-8" /></g>,
    play: <g {...p}><circle cx="20" cy="20" r="16" /><path d="M16 13l11 7-11 7z" fill="currentColor" /></g>,
    window: <g {...p}><rect x="4" y="7" width="32" height="26" rx="2" /><path d="M4 14h32M9 10.5h.01M13 10.5h.01" /></g>,
    clap: <g {...p}><rect x="5" y="17" width="30" height="18" rx="2" /><path d="M5 17l4-9 26 4-2 5M12 9l5 8M20 10l5 8M28 11l4 7" /></g>,
    trend: <g {...p}><path d="M4 32l10-12 7 7 15-17" /><path d="M27 10h9v9" /></g>,
    quote: <g {...p}><path d="M6 24c0-8 4-13 11-15M23 24c0-8 4-13 11-15" /><rect x="6" y="20" width="9" height="10" /><rect x="23" y="20" width="9" height="10" /></g>,
    spark: <g {...p}><path d="M20 3c1 9 4 13 14 14-10 1-13 5-14 17-1-12-4-16-14-17 10-1 13-5 14-14z" /><path d="M31 27l1 4 4 1-4 1-1 4-1-4-4-1 4-1z" /></g>,
    cart: <g {...p}><path d="M4 6h5l4 18h18l4-12H11" /><circle cx="15" cy="31" r="2.5" /><circle cx="29" cy="31" r="2.5" /></g>,
  }
  return <svg viewBox="0 0 40 40" className={className} aria-hidden="true">{paths[name]}</svg>
}
