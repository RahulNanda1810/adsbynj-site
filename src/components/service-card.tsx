"use client"
import Link from "next/link"
import { useRef } from "react"
import type { Service } from "@/data/services"
import { Glyph } from "@/components/glyph"

/** Expressive capability card — unique accent colour, big type, custom glyph, pointer-reactive tilt. */
export function ServiceCard({ s, className = "", tall }: { s: Service; className?: string; tall?: boolean }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5
    el.style.transform = `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 6}deg) translateY(-4px)`
  }
  const onLeave = () => { if (ref.current) ref.current.style.transform = "" }
  return (
    <Link
      ref={ref} href={`/services/${s.slug}`} onMouseMove={onMove} onMouseLeave={onLeave} data-cursor="Explore"
      className={`group relative flex flex-col justify-between overflow-hidden rounded-[22px] p-6 transition-transform duration-500 [transition-timing-function:var(--ease)] ${tall ? "min-h-[22rem]" : "min-h-[16rem]"} ${className}`}
      style={{ background: s.color, color: s.fg }}
    >
      <div className="flex items-start justify-between">
        <Glyph name={s.glyph} className="h-10 w-10 transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:rotate-[16deg] group-hover:scale-110" />
        <span className="mono opacity-60">{s.no}</span>
      </div>
      <div>
        <h3 className="display text-[clamp(1.5rem,2.3vw,2.2rem)] leading-[.92]">{s.name.replace(" & ", " & ")}</h3>
        <p className="mt-3 max-w-[26ch] text-[.85rem] leading-snug opacity-80">{s.short}</p>
        <div className="mt-5 flex items-center gap-2 text-sm font-semibold">
          <span className="arrow-pill h-9 w-9 group-hover:bg-current/10"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" className="group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"><path d="M3 13L13 3M5 3h8v8" /></svg></span>
          <span className="link-u">Explore</span>
        </div>
      </div>
      <span className="pointer-events-none absolute -bottom-10 -right-6 display text-[8rem] leading-none opacity-[.07] transition-transform duration-700 group-hover:-translate-y-3" aria-hidden="true">{s.no}</span>
    </Link>
  )
}
