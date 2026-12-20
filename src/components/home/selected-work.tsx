"use client"
import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { gsap } from "gsap"
import { motionOff } from "@/components/motion"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { clientProjects, conceptProjects, type Project } from "@/data/projects"
import { Reveal } from "@/components/reveal"

gsap.registerPlugin(ScrollTrigger)

/** Live client work, side by side. Images drift gently inside their frames on scroll. */
export function SelectedWork() {
  const root = useRef<HTMLElement>(null)
  useEffect(() => {
    const el = root.current
    if (!el || motionOff()) return
    const ctx = gsap.context(() => {
      el.querySelectorAll<HTMLElement>("[data-parallax] img").forEach((img) => {
        gsap.fromTo(img, { yPercent: -4 }, { yPercent: 4, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } })
      })
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="dark sec relative overflow-hidden" aria-labelledby="work-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal kind="lines">
            <h2 id="work-h" className="display h-lg">
              <span className="mask"><span>Selected <em className="serif-i font-normal">Work</em><span className="text-red">.</span></span></span>
            </h2>
          </Reveal>
          <Reveal delay={.2}>
            <Link href="/museum" className="serif-i link-u text-[clamp(1.3rem,2.2vw,2rem)]" data-cursor="Walk">Enter the museum <span aria-hidden="true">↗</span></Link>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-12 gap-x-4 gap-y-14 md:mt-16">
          {clientProjects.map((p, i) => <Card key={p.slug} p={p} delay={i * .1} />)}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-[color:var(--line)] pt-8">
          <p className="text-sm opacity-70">
            Plus {conceptProjects.length} speculative brand projects in the{" "}
            <Link href="/work#concept-lab" className="link-u font-semibold">Concept Lab</Link>.
          </p>
          <Link href="/work" className="btn cream">View all work <span className="arw">↗</span></Link>
        </div>
      </div>
    </section>
  )
}

function Card({ p, delay }: { p: Project; delay: number }) {
  return (
    <article className="group col-span-12 md:col-span-6">
      <Link href={`/work/${p.slug}`} className="block" data-cursor="View case">
        <Reveal kind="clip" delay={delay} className="card-img relative aspect-[16/13] w-full" style={{ background: p.theme.bg }}>
          <div data-parallax className="absolute inset-[-5%_0]">
            <Image src={p.hero.src} alt={p.hero.alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease)] group-hover:scale-[1.03]" />
          </div>
        </Reveal>
        <div className="mt-6 flex items-start justify-between gap-6">
          <div className="min-w-0">
            <h3 className="display flex items-start gap-3 text-[clamp(2.2rem,4.6vw,4.2rem)] leading-none transition-transform duration-500 [transition-timing-function:var(--ease)] group-hover:translate-x-2">
              {p.mark}
              <svg className="mt-[.12em] h-[.45em] w-[.45em] shrink-0" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><path d="M3 13L13 3M5 3h8v8" /></svg>
            </h3>
            <p className="mt-3 text-[1.05rem] opacity-70">{p.live?.category.split(" / ").map((c, i) => <span key={c}>{i > 0 && <span className="mx-3 opacity-60">/</span>}{c}</span>)}</p>
          </div>
          <span className="arrow-pill mt-2 shrink-0 border-cream/60 transition-colors duration-300 group-hover:bg-cream group-hover:text-ink">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13L13 3M5 3h8v8" /></svg>
          </span>
        </div>
      </Link>
    </article>
  )
}
