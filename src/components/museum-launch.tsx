"use client"
import { usePathname } from "next/navigation"

/** Persistent launch into the 3D museum — a feature of the site, not the site. */
export function MuseumLaunch() {
  const p = usePathname()
  if (p === "/contact") return null
  return (
    <a
      href="/museum" data-cursor="Walk"
      aria-label="Enter the 3D museum" className="group fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-[700] flex items-center gap-2 rounded-full bg-ink py-2 pl-2 pr-3 text-cream md:bottom-5 md:right-5 md:gap-3 md:py-2.5 md:pl-3 md:pr-4 shadow-[0_14px_34px_rgba(23,23,23,.28)] transition-transform duration-500 [transition-timing-function:var(--ease)] hover:-translate-y-1"
    >
      <span className="relative grid h-7 w-7 place-items-center">
        <i className="absolute inset-0 animate-ping rounded-full border border-red opacity-60 [animation-duration:2.4s]" />
        <b className="block h-2 w-2 rounded-full bg-red" />
      </span>
      <span className="grid leading-tight">
        <small className="hidden text-[.56rem] uppercase tracking-[.18em] opacity-60 sm:block">Walk the work · 3D</small>
        <span className="text-[.8rem] font-semibold md:text-[.86rem]"><span className="md:hidden">3D museum</span><span className="hidden md:inline">Enter the museum</span></span>
      </span>
      <span className="text-sm opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
    </a>
  )
}
