"use client"
import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { gsap } from "gsap"
import { motionOff } from "@/components/motion"

const titles: Record<string, string> = { "": "Home", work: "Work", services: "Services", industries: "Industries", studio: "Studio", insights: "Insights", contact: "Let's create", privacy: "Privacy", terms: "Terms" }

/**
 * Route transition: a short ink wipe up, the page name flashes, then the layer wipes out
 * while the new content clips in. Never blocks navigation — it plays over the already-rendered route.
 */
export function PageTransition() {
  const pathname = usePathname()
  const root = useRef<HTMLDivElement>(null)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) { first.current = false; return }
    const el = root.current
    if (!el || motionOff()) return
    const layer = el.querySelector(".pt__layer")!, title = el.querySelector(".pt__title")!
    const seg = pathname.split("/")[1] || ""
    title.textContent = titles[seg] || seg.replace(/-/g, " ")
    const main = document.getElementById("content")
    const tl = gsap.timeline()
    tl.set(layer, { transformOrigin: "bottom", yPercent: 0, scaleY: 1 })
      .fromTo(title, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .35, ease: "power3.out" }, .05)
      .to(title, { opacity: 0, y: -18, duration: .3, ease: "power3.in" }, .55)
      .set(layer, { transformOrigin: "top" }, .6)
      .to(layer, { scaleY: 0, duration: .6, ease: "power4.inOut" }, .6)
      .set(layer, { yPercent: 101, scaleY: 1 })
    if (main) tl.fromTo(main, { clipPath: "inset(6% 0 0 0)", y: 24 }, { clipPath: "inset(0% 0 0 0)", y: 0, duration: .8, ease: "power4.out", clearProps: "clipPath,transform" }, .7)
    return () => { tl.kill() }
  }, [pathname])

  return (
    <div ref={root} className="pt" aria-hidden="true">
      <div className="pt__layer" />
      <div className="pt__title" />
    </div>
  )
}
