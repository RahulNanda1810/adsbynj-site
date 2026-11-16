"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { motionOff } from "@/components/motion"

/** Seamless marquee. Slows on hover; respects reduced motion (static). */
export function Ticker({ items, className = "", speed = 60, glyph = "✳" }: { items: readonly string[]; className?: string; speed?: number; glyph?: string }) {
  const track = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = track.current
    if (!el || motionOff()) return
    const half = el.scrollWidth / 2
    const tween = gsap.to(el, { x: -half, duration: half / speed, ease: "none", repeat: -1 })
    const slow = () => gsap.to(tween, { timeScale: .25, duration: .6 })
    const fast = () => gsap.to(tween, { timeScale: 1, duration: .6 })
    const p = el.parentElement!
    p.addEventListener("mouseenter", slow); p.addEventListener("mouseleave", fast)
    return () => { tween.kill(); p.removeEventListener("mouseenter", slow); p.removeEventListener("mouseleave", fast) }
  }, [speed])
  const row = [...items, ...items]
  return (
    <div className={`ticker ${className}`} aria-label={items.join(", ")}>
      <div ref={track} className="ticker__track py-4">
        {row.map((t, i) => (
          <span key={i} className="ticker__item display text-[clamp(1.4rem,3.4vw,3rem)]" aria-hidden={i >= items.length}>
            <span>{t}</span>
            <span className="text-red text-[.7em]">{glyph}</span>
          </span>
        ))}
      </div>
    </div>
  )
}
