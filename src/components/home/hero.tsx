"use client"
import { useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { gsap } from "gsap"
import { motionOff } from "@/components/motion"
import { getProject } from "@/data/projects"
import { Magnetic } from "@/components/magnetic"

const hero = getProject("sexsea")!

/**
 * Hero, framed like the reference: a compact sentence-case headline on the left,
 * the cut-out campaign model rising from the bottom right over a red field,
 * a lime stroke drawn across the type, and the product bottom-centre.
 * Sequence: paper → headline lines → "ignore." → red field → model → stroke → product → labels.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || motionOff()) return
    const ctx = gsap.context(() => {
      const scribble = el.querySelector<SVGPathElement>(".h-scribble path")
      if (scribble) { const len = scribble.getTotalLength(); gsap.set(scribble, { strokeDasharray: len, strokeDashoffset: len }) }
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } })
      tl.fromTo(".h-paper", { scaleY: 0 }, { scaleY: 1, duration: 1, ease: "power4.inOut", transformOrigin: "top" }, 0)
        .fromTo(".h-line > span", { yPercent: 115 }, { yPercent: 0, duration: 1.1, stagger: .09 }, .3)
        .fromTo(".h-ignore", { scale: .6, opacity: 0, skewX: -12 }, { scale: 1, opacity: 1, skewX: 0, duration: 1.1, ease: "expo.out" }, .8)
        .fromTo(".h-red", { scale: 0, rotate: -25 }, { scale: 1, rotate: 0, duration: 1.5, ease: "expo.out" }, .4)
        .fromTo(".h-model", { yPercent: 18, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 1.6, ease: "expo.out" }, .6)
        .to(".h-scribble path", { strokeDashoffset: 0, duration: 1.1, ease: "power2.inOut" }, 1.2)
        .fromTo(".h-product", { y: 60, opacity: 0, rotate: -6 }, { y: 0, opacity: 1, rotate: 0, duration: 1.2, ease: "expo.out" }, 1.3)
        .fromTo(".h-meta", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .08 }, 1.1)
        .fromTo(".h-badge", { scale: 0, rotate: -40 }, { scale: 1, rotate: 0, duration: 1, ease: "back.out(1.6)" }, 1.7)

      if (window.matchMedia("(pointer:fine)").matches) {
        const q = (sel: string, d: number) => ({ x: gsap.quickTo(el.querySelector(sel), "x", { duration: d, ease: "power3.out" }), y: gsap.quickTo(el.querySelector(sel), "y", { duration: d, ease: "power3.out" }) })
        const model = q(".h-model", 1.2), red = q(".h-red", 1.6), product = q(".h-product", .9), scrib = q(".h-scribble", 1)
        const move = (e: MouseEvent) => {
          const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5
          model.x(nx * -16); model.y(ny * -10); red.x(nx * 30); red.y(ny * 22); product.x(nx * -34); product.y(ny * -24); scrib.x(nx * 14); scrib.y(ny * 10)
        }
        el.addEventListener("mousemove", move)
      }
    }, el)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={root} className="relative min-h-[100svh] overflow-hidden" aria-labelledby="hero-h">
      <div className="h-paper pointer-events-none absolute inset-0 bg-cream" aria-hidden="true" />

      {/* right-hand campaign composition: red field, cut-out model, product */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[58%] md:block" aria-hidden="true">
        <div className="h-red absolute left-[22%] top-[20%] h-[68vw] w-[68vw] max-h-[1000px] max-w-[1000px] rounded-full bg-red" />
        <div className="h-model absolute bottom-0 right-[-6%] h-[86%] w-[74%]">
          <Image src="/images/work/sexsea-cutout.png" alt="" fill priority sizes="45vw" className="object-contain object-bottom" />
        </div>
      </div>
      <div className="h-product pointer-events-none absolute bottom-[-6%] left-[40%] z-20 hidden w-[24vw] max-w-[420px] md:block" aria-hidden="true">
        <Image src="/images/work/sexsea-jar-cutout.png" alt="" width={1000} height={1000} sizes="24vw" className="drop-shadow-[0_30px_50px_rgba(23,23,23,.25)]" />
      </div>
      <div className="h-badge absolute bottom-[14%] right-[4%] z-20 hidden md:block" aria-hidden="true">
        <Badge />
      </div>

      <div className="wrap relative z-10 grid min-h-[100svh] grid-cols-12 gap-x-4 pb-14 pt-[calc(var(--nav-h)+2.5rem)] md:pt-[calc(var(--nav-h)+4rem)]">
        <div className="cq col-span-12 flex flex-col justify-center md:col-span-7 lg:col-span-6">
          <p className="h-meta mono mb-8 text-[.72rem] font-semibold">Web Development / Branding / Creative / Content <span className="ml-3 inline-block h-px w-10 translate-y-[-3px] bg-[var(--line)]" /></p>

          <div className="relative">
            <svg className="h-scribble pointer-events-none absolute left-[50%] top-[-6%] z-0 h-[62%] w-[58%]" viewBox="0 0 400 240" fill="none" aria-hidden="true">
              <path d="M18 212 C 60 150, 110 80, 150 44 C 162 34, 170 40, 162 58 C 140 110, 120 150, 128 158 C 142 170, 200 100, 250 50 C 262 38, 274 40, 268 58 C 250 108, 232 150, 240 160 C 254 174, 320 110, 384 40" stroke="var(--lime)" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <h1 id="hero-h" className="display relative z-10 text-[clamp(2.9rem,14cqw,7.8rem)] normal-case tracking-[-0.045em]" style={{ lineHeight: .9 }}>
              <span className="h-line mask"><span>We make</span></span>
              <span className="h-line mask"><span>brands</span></span>
              <span className="h-line mask"><span>impossible</span></span>
              <span className="h-line mask flex items-baseline gap-[.2em]">
                <span>to</span>
                <span className="h-ignore serif-i inline-block text-[1.12em] text-red">ignore.</span>
              </span>
            </h1>
          </div>

          <p className="h-meta mt-9 max-w-[24rem] text-[1.05rem] leading-[1.45] md:text-[1.15rem]">An independent creative and technology studio building distinctive websites, brand identities and digital experiences for ambitious businesses.</p>

          <div className="h-meta mt-9 flex flex-wrap items-center gap-6">
            <Magnetic>
              <Link href="/work" className="group flex items-center gap-4 font-semibold" data-cursor="Go">
                <span className="grid h-14 w-14 place-items-center rounded-full border-[1.5px] border-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-cream">
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M2 9h14M10 3l6 6-6 6" /></svg>
                </span>
                See our work
              </Link>
            </Magnetic>
            {/* Swap back to a "Play showreel" link once an original agency showreel exists. */}
            <Link href="/contact" className="group flex items-center gap-3 rounded-full border border-[color:var(--line)] py-2.5 pl-3 pr-4 text-sm font-semibold transition-colors hover:border-ink" data-cursor="Quote">
              <span className="grid h-7 w-7 place-items-center rounded-full border border-current"><svg width="10" height="10" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 13L13 3M5 3h8v8" /></svg></span>
              Get a Quote
            </Link>
          </div>
        </div>

        {/* mobile: photo below the type */}
        <div className="col-span-12 mt-10 md:hidden">
          <div className="relative overflow-hidden rounded-[8px] bg-red">
            <Image src={hero.hero.src} alt={hero.hero.alt} width={hero.hero.w} height={hero.hero.h} priority sizes="100vw" className="w-full" />
            <span className="absolute bottom-3 left-3 rounded-full bg-cream px-3 py-1.5 text-[.65rem] font-semibold uppercase tracking-[.14em] text-ink">{hero.mark} · Concept Lab</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Laurel badge — "Creative Agency Studio" on a slow-turning circle. */
function Badge() {
  return (
    <svg width="150" height="150" viewBox="0 0 150 150" className="text-cream [animation:spin_28s_linear_infinite]" aria-hidden="true">
      <defs><path id="hb" d="M75 75 m -52 0 a 52 52 0 1 1 104 0 a 52 52 0 1 1 -104 0" /></defs>
      <circle cx="75" cy="75" r="72" fill="rgba(23,23,23,.55)" />
      <text fill="currentColor" fontSize="11" fontWeight="700" letterSpacing="2" fontFamily="var(--font-body)" textLength="322" lengthAdjust="spacing"><textPath href="#hb" textLength="322" lengthAdjust="spacing">CREATIVE AGENCY STUDIO · ADSBYNJ ·</textPath></text>
      <text x="75" y="88" textAnchor="middle" fill="currentColor" fontSize="40" fontStyle="italic" fontFamily="var(--font-display)">A</text>
      <path d="M52 84 C 64 76, 80 70, 98 62" stroke="var(--red)" strokeWidth="5" strokeLinecap="round" fill="none" />
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </svg>
  )
}
