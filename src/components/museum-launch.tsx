"use client"
import { usePathname } from "next/navigation"

/** Persistent launch into the 3D museum — a feature of the site, not the site. */
export function MuseumLaunch() {
  const p = usePathname()
  if (p === "/contact") return null
  return (
    <a
      href="/museum" data-cursor="Walk"
      className="group fixed bottom-5 right-5 z-[700] flex items-center gap-3 rounded-full bg-ink py-2.5 pl-3 pr-4 text-cream shadow-[0_14px_34px_rgba(23,23,23,.28)] transition-transform duration-500 [transition-timing-function:var(--ease)] hover:-translate-y-1"
    >
      <span className="relative grid h-7 w-7 place-items-center">
        <i className="absolute inset-0 animate-ping rounded-full border border-red opacity-60 [animation-duration:2.4s]" />
        <b className="block h-2 w-2 rounded-full bg-red" />
      </span>
      <span className="grid leading-tight">
        <small className="hidden text-[.56rem] uppercase tracking-[.18em] opacity-60 sm:block">Walk the work · 3D</small>
        <span className="text-[.86rem] font-semibold">Enter the museum</span>
      </span>
      <span className="text-sm opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>
    </a>
  )
}
