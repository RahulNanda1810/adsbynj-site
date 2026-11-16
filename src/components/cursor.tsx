"use client"
import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"

/** Refined custom cursor: a small difference-blend dot, growing into a red label over elements with data-cursor. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const label = useRef<HTMLDivElement>(null)
  const [text, setText] = useState("")

  useEffect(() => {
    if (!window.matchMedia("(pointer:fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    document.body.classList.add("has-cursor")
    const d = dot.current!, l = label.current!
    const dx = gsap.quickTo(d, "x", { duration: .12, ease: "power2.out" })
    const dy = gsap.quickTo(d, "y", { duration: .12, ease: "power2.out" })
    const lx = gsap.quickTo(l, "x", { duration: .35, ease: "power3.out" })
    const ly = gsap.quickTo(l, "y", { duration: .35, ease: "power3.out" })

    const move = (e: MouseEvent) => { dx(e.clientX); dy(e.clientY); lx(e.clientX); ly(e.clientY) }
    const over = (e: MouseEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]")
      const hot = (e.target as HTMLElement).closest("a, button, [role=button], input, textarea, select, label")
      if (t) { setText(t.dataset.cursor || ""); l.classList.add("on"); d.parentElement!.classList.add("hide") }
      else { l.classList.remove("on"); d.parentElement!.classList.remove("hide") }
      gsap.to(d, { width: hot && !t ? 26 : 10, height: hot && !t ? 26 : 10, duration: .3 })
    }
    const leave = () => gsap.to([d, l], { opacity: 0, duration: .2 })
    const enter = () => gsap.to([d, l], { opacity: 1, duration: .2 })
    window.addEventListener("mousemove", move, { passive: true })
    window.addEventListener("mouseover", over)
    document.documentElement.addEventListener("mouseleave", leave)
    document.documentElement.addEventListener("mouseenter", enter)
    return () => {
      document.body.classList.remove("has-cursor")
      window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over)
      document.documentElement.removeEventListener("mouseleave", leave); document.documentElement.removeEventListener("mouseenter", enter)
    }
  }, [])

  return (
    <>
      <div className="cur" aria-hidden="true"><div ref={dot} className="cur__dot" /></div>
      <div ref={label} className="cur__label" aria-hidden="true">{text}</div>
    </>
  )
}
