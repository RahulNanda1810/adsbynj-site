"use client"
import { useEffect, useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motionOff } from "@/components/motion"

gsap.registerPlugin(ScrollTrigger)

function useDraw(ref: React.RefObject<SVGPathElement | null>, delay: number, onScroll: boolean, duration: number, ease: string) {
  useEffect(() => {
    const p = ref.current
    if (!p || motionOff()) return
    const len = p.getTotalLength()
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len })
    const tween = gsap.to(p, { strokeDashoffset: 0, duration, ease, delay, scrollTrigger: onScroll ? { trigger: p, start: "top 95%", once: true } : undefined })
    return () => { tween.scrollTrigger?.kill(); tween.kill() }
  }, [ref, delay, onScroll, duration, ease])
}

/**
 * The ADSBYNJ signature stroke — a hand-drawn red "N" flourish that draws itself.
 * Used as the brand's recurring graphic gesture: under headlines, in transitions, hover states and loaders.
 */
export function Stroke({ className = "", color = "var(--red)", delay = 0, onScroll = true, width = 3.2 }: {
  className?: string; color?: string; delay?: number; onScroll?: boolean; width?: number
}) {
  const ref = useRef<SVGPathElement>(null)
  useDraw(ref, delay, onScroll, 1.3, "power2.inOut")
  return (
    <svg className={className} viewBox="0 0 320 120" fill="none" aria-hidden="true" preserveAspectRatio="none">
      <path ref={ref} d="M12 96 C 40 70, 60 40, 76 22 C 84 14, 90 20, 86 34 C 76 66, 70 88, 78 94 C 90 102, 120 60, 150 30 C 160 20, 170 26, 166 40 C 158 70, 150 90, 158 96 C 170 104, 210 56, 246 24 C 262 10, 274 18, 268 40 C 262 62, 254 82, 262 92 C 272 104, 296 90, 310 80"
        stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}

/** Short underline version — a single confident swipe. */
export function Underline({ className = "", color = "var(--red)", delay = 0 }: { className?: string; color?: string; delay?: number }) {
  const ref = useRef<SVGPathElement>(null)
  useDraw(ref, delay, true, 1, "power3.inOut")
  return (
    <svg className={className} viewBox="0 0 400 40" fill="none" aria-hidden="true" preserveAspectRatio="none">
      <path ref={ref} d="M6 28 C 80 14, 160 10, 240 16 C 290 20, 330 26, 394 20 C 360 22, 320 24, 300 30" stroke={color} strokeWidth="6" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
