"use client"
import { useEffect, useRef, type ReactNode } from "react"
import { gsap } from "gsap"

/** Magnetic wrapper — the child is pulled gently toward the cursor on desktop. */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ref.current
    if (!el || !window.matchMedia("(pointer:fine)").matches) return
    const xTo = gsap.quickTo(el, "x", { duration: .6, ease: "power3.out" })
    const yTo = gsap.quickTo(el, "y", { duration: .6, ease: "power3.out" })
    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const leave = () => { xTo(0); yTo(0) }
    el.addEventListener("mousemove", move)
    el.addEventListener("mouseleave", leave)
    return () => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave) }
  }, [strength])
  return <div ref={ref} className={`inline-block ${className}`}>{children}</div>
}
