"use client"
import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { gsap } from "gsap"
import { motionOff } from "@/components/motion"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { featuredProjects, type Project } from "@/data/projects"
import { Reveal } from "@/components/reveal"

gsap.registerPlugin(ScrollTrigger)

/** Asymmetric, living portfolio: images drift on scroll, hover reveals the secondary campaign visual. */
export function SelectedWork() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = root.current
    if (!el || motionOff()) return
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-drift]").forEach((card) => {
        const amt = Number(card.dataset.drift)
        gsap.fromTo(card, { y: amt }, { y: -amt, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1.2 } })
        const img = card.querySelector("img")
        if (img) gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true } })
      })
    }, el)
    return () => ctx.revert()
  }, [])

  const [a, b, c, d] = featuredProjects
  return (
    <section ref={root} className="dark sec relative overflow-hidden" aria-labelledby="work-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-5">Featured work <span className="mono opacity-60">(0{featuredProjects.length})</span></p>
            <Reveal kind="lines"><h2 id="work-h" className="display h-lg"><span className="mask"><span>Selected</span></span><span className="mask"><span>Work<span className="text-red">.</span></span></span></h2></Reveal>
          </div>
          <Reveal className="max-w-xs text-sm opacity-70" delay={.2}>Live websites built for real clients, alongside selected work from our Concept Lab.</Reveal>
        </div>

        <div className="mt-14 grid grid-cols-12 gap-x-4 gap-y-14 md:mt-20 md:gap-y-24">
          <Card p={a} className="col-span-12 md:col-span-7" ratio="aspect-[4/5] md:aspect-[5/4]" drift={30} big />
          <Card p={b} className="col-span-12 md:col-span-4 md:col-start-9 md:mt-32" ratio="aspect-[4/5]" drift={-40} />
          <Card p={c} className="col-span-12 md:col-span-5 md:col-start-2 md:-mt-10" ratio="aspect-[4/5]" drift={50} />
          <Card p={d} className="col-span-12 md:col-span-5 md:col-start-8 md:mt-24" ratio="aspect-square" drift={-20} />
        </div>

        <div className="mt-16 flex justify-center md:mt-24">
          <Link href="/work" className="btn cream">View all work <span className="arw">↗</span></Link>
        </div>
      </div>
    </section>
  )
}

function Card({ p, className, ratio, drift, big }: { p: Project; className: string; ratio: string; drift: number; big?: boolean }) {
  return (
    <article className={`group ${className}`} data-drift={drift}>
      <Link href={`/work/${p.slug}`} className="block" data-cursor="View case">
        <Reveal kind="clip" className={`card-img relative ${ratio} w-full`}>
          <Image src={p.hero.src} alt={p.hero.alt} fill sizes="(max-width:768px) 100vw, 55vw" className="object-cover" />
          <Image src={p.secondary.src} alt="" fill sizes="(max-width:768px) 100vw, 55vw" aria-hidden="true" className="object-cover opacity-0 transition-opacity duration-700 [transition-timing-function:var(--ease)] group-hover:opacity-100" />
          <span className="absolute left-4 top-4 flex gap-2">
            <span className="tag solid bg-cream text-ink border-cream">{p.industry}</span>
            {p.kind === "client" ? <span className="tag solid border-red bg-red text-cream">Live</span> : <span className="tag solid border-ink bg-ink text-cream">Concept</span>}
          </span>
          <span className="arrow-pill absolute bottom-4 right-4 bg-cream text-ink border-transparent opacity-0 translate-y-2 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13L13 3M5 3h8v8" /></svg>
          </span>
        </Reveal>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className={`display transition-transform duration-500 [transition-timing-function:var(--ease)] group-hover:translate-x-2 ${big ? "text-[clamp(2rem,4.4vw,3.8rem)]" : "text-[clamp(1.6rem,2.8vw,2.4rem)]"}`}>{p.mark}</h3>
            <p className="mt-2 text-sm opacity-70">{p.live?.category ?? `Concept Lab · ${p.services.join(" / ")}`}</p>
          </div>
          <span className="mono mt-2 shrink-0 opacity-50">{p.year}</span>
        </div>
      </Link>
    </article>
  )
}
