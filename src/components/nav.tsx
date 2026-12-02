"use client"
import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { gsap } from "gsap"
import { motionOff } from "@/components/motion"
import { site } from "@/data/site"
import { featuredProjects } from "@/data/projects"
import { Wordmark } from "@/components/wordmark"
import { Magnetic } from "@/components/magnetic"

export function Nav() {
  const pathname = usePathname()
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [preview, setPreview] = useState(0)
  const menuRef = useRef<HTMLDivElement>(null)
  const onDark = pathname.startsWith("/work/") // case studies open on a dark hero

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  const mounted = useRef(false)
  useEffect(() => {
    const el = menuRef.current
    if (!el) return
    const lenis = window.__lenis
    const items = el.querySelectorAll(".mn-item"), side = el.querySelectorAll(".mn-side")
    // Stop any open/close still in flight, so a late "hide" can never fire after the menu reopens.
    gsap.killTweensOf([el, items, side])
    if (open) {
      lenis?.stop()
      document.body.style.overflow = "hidden"
      gsap.set(el, { display: "grid" })
      el.scrollTop = 0
      if (motionOff()) { gsap.set(el, { clipPath: "inset(0 0 0% 0)" }); gsap.set([items, side], { clearProps: "transform,opacity" }); return }
      gsap.timeline()
        .fromTo(el, { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: .6, ease: "power4.inOut" })
        .fromTo(items, { yPercent: 110 }, { yPercent: 0, duration: .8, ease: "power4.out", stagger: .06 }, "-=.25")
        .fromTo(side, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: "power3.out", stagger: .08 }, "-=.5")
    } else {
      document.body.style.overflow = ""
      lenis?.start()
      if (!mounted.current || motionOff()) { gsap.set(el, { display: "none", clipPath: "inset(0 0 100% 0)" }); return }
      gsap.to(el, { clipPath: "inset(0 0 100% 0)", duration: .5, ease: "power4.inOut", onComplete: () => { gsap.set(el, { display: "none" }) } })
    }
  }, [open])
  useEffect(() => { mounted.current = true }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[900] transition-[background,backdrop-filter,box-shadow] duration-500 ${solid && !open ? "backdrop-blur-md shadow-[0_1px_0_var(--line)]" : ""}`}
        style={{ height: "calc(var(--nav-h) + env(safe-area-inset-top))", paddingTop: "env(safe-area-inset-top)", background: solid && !open ? (onDark ? "rgba(23,23,23,.78)" : "rgba(243,238,227,.82)") : "transparent", color: open ? "var(--cream)" : onDark ? "var(--cream)" : "var(--ink)" }}
      >
        <div className="wrap flex h-full items-center justify-between gap-6">
          <Link href="/" aria-label="ADSBYNJ home" data-cursor="Home" className="relative z-10">
            <Wordmark size={22} />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {site.nav.map((n) => (
              <Link key={n.href} href={n.href} className="link-u text-[.92rem] font-medium" aria-current={pathname.startsWith(n.href) ? "page" : undefined}>
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="relative z-10 flex items-center gap-3">
            <Magnetic>
              <Link href="/contact" className={`btn hidden sm:inline-flex ${open || onDark ? "cream" : ""}`}>
                Let&apos;s Create <span className="arw">↗</span>
              </Link>
            </Magnetic>
            <button
              type="button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen((o) => !o)}
              className="grid h-11 w-11 place-items-center rounded-full border border-current" data-cursor={open ? "Close" : "Menu"} aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative block h-3 w-5">
                <i className={`absolute left-0 top-0 h-[1.5px] w-full bg-current transition-transform duration-500 [transition-timing-function:var(--ease)] ${open ? "translate-y-[5.5px] rotate-45" : ""}`} />
                <i className={`absolute bottom-0 left-0 h-[1.5px] w-full bg-current transition-transform duration-500 [transition-timing-function:var(--ease)] ${open ? "-translate-y-[5.5px] -rotate-45" : ""}`} />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen editorial menu — unfolds like a poster */}
      <div id="menu" ref={menuRef} data-lenis-prevent className="dark fixed inset-0 z-[850] hidden grid-cols-12 grid-rows-[1fr_auto] gap-6 lg:grid-rows-1 overflow-y-auto overscroll-contain px-[var(--gutter)] pb-[calc(2rem+env(safe-area-inset-bottom))] pt-[calc(var(--nav-h)+1.5rem)]" style={{ clipPath: "inset(0 0 100% 0)" }} aria-hidden={!open}>
        <nav aria-label="Menu" className="col-span-12 flex flex-col justify-center self-center lg:col-span-7">
          {[{ label: "Home", href: "/" }, ...site.nav, { label: "Contact", href: "/contact" }].map((n, i) => (
            <span key={n.href} className="mask">
              <Link
                href={n.href} onMouseEnter={() => setPreview(i % featuredProjects.length)}
                className="mn-item display group flex items-baseline gap-4 py-[.06em] text-[clamp(2.1rem,min(8vw,9.2svh),7rem)] transition-colors hover:text-red md:gap-5"
                data-cursor="Go"
              >
                <span className="mono -translate-y-[1.5em] text-[.6rem] opacity-50">0{i + 1}</span>
                <span>{n.label}</span>
                <span className="serif-i ml-2 translate-y-2 text-[.4em] opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">→</span>
              </Link>
            </span>
          ))}
        </nav>

        <aside className="col-span-12 hidden flex-col justify-center gap-8 self-center lg:col-span-5 lg:flex">
          <div className="mn-side relative ml-auto aspect-[4/5] w-[min(30vw,380px,52svh)] overflow-hidden">
            {featuredProjects.map((p, i) => (
              <Image key={p.slug} src={p.hero.src} alt="" fill sizes="34vw" className={`object-cover transition-all duration-700 [transition-timing-function:var(--ease)] ${preview === i ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
            ))}
            <span className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-cream px-3 py-1.5 text-[.65rem] font-semibold uppercase tracking-[.14em] text-ink">
              {featuredProjects[preview].mark} · {featuredProjects[preview].industry}
            </span>
          </div>
          <div className="mn-side ml-auto grid w-[min(30vw,380px,52svh)] grid-cols-1 gap-5 text-sm">
            <div>
              <p className="eyebrow bare mb-2 flex opacity-60">Start a project</p>
              <a href={`mailto:${site.email}`} className="link-u text-lg font-semibold">{site.email}</a>
            </div>
            <div>
              <p className="eyebrow bare mb-2 flex opacity-60">Follow</p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {site.social.map((s) => <li key={s.label}><a className="link-u" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}
              </ul>
            </div>
          </div>
        </aside>
        <div className="mn-side col-span-12 flex items-center justify-between border-t border-[color:var(--line)] pt-5 text-xs opacity-70 lg:hidden">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <Link href="/museum" className="link-u">Enter the museum ↗</Link>
        </div>
      </div>
    </>
  )
}
