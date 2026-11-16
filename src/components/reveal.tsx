"use client"
import { useEffect, useRef, type ElementType, type ReactNode } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { motionOff } from "@/components/motion"

gsap.registerPlugin(ScrollTrigger)

type Props = {
  as?: ElementType
  className?: string
  children: ReactNode
  /** "up" fades/rises, "lines" animates each .mask > * child, "clip" wipes the element, "chars" splits text */
  kind?: "up" | "lines" | "clip" | "chars"
  delay?: number
  stagger?: number
  style?: React.CSSProperties
}

/** Scroll-triggered reveal. Children are left intact; only transforms/opacity move. */
export function Reveal({ as: Tag = "div", className = "", children, kind = "up", delay = 0, stagger = 0.08, style }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (motionOff()) { el.style.opacity = "1"; return }
    const ctx = gsap.context(() => {
      const trig = { trigger: el, start: "top 90%", once: true }
      if (kind === "lines") {
        const lines = el.querySelectorAll<HTMLElement>(".mask > *")
        gsap.set(el, { opacity: 1 })
        gsap.fromTo(lines, { yPercent: 110, rotate: 2 }, { yPercent: 0, rotate: 0, duration: 1, ease: "power4.out", stagger, delay, scrollTrigger: trig })
      } else if (kind === "clip") {
        gsap.set(el, { opacity: 1 })
        gsap.fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.2, ease: "power4.inOut", delay, scrollTrigger: trig, clearProps: "clipPath" })
        const img = el.querySelector("img, video")
        if (img) gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.6, ease: "power3.out", delay, scrollTrigger: trig, clearProps: "transform" })
      } else if (kind === "chars") {
        const text = el.textContent || ""
        el.setAttribute("aria-label", text)
        el.innerHTML = text.split("").map((c) => `<span class="inline-block" aria-hidden="true">${c === " " ? "&nbsp;" : c}</span>`).join("")
        gsap.set(el, { opacity: 1 })
        gsap.fromTo(el.children, { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .7, ease: "power4.out", stagger: 0.025, delay, scrollTrigger: trig })
      } else {
        gsap.fromTo(el, { y: 28, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: "power3.out", delay, scrollTrigger: trig, clearProps: "transform" })
      }
    }, el)
    // Layout can still be settling (fonts, images) when triggers are measured — re-measure shortly after.
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 250)
    return () => { window.clearTimeout(t); ctx.revert() }
  }, [kind, delay, stagger])

  return <Tag ref={ref} className={className} style={style} data-reveal="">{children}</Tag>
}
