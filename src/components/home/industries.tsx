"use client"
import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { primaryIndustries, industries } from "@/data/industries"
import { projects } from "@/data/projects"
import { Reveal } from "@/components/reveal"
import { Stroke } from "@/components/stroke"

/** Campaign-universe switcher: selecting an industry changes the image, the background colour and the related work. */
export function Industries() {
  const [i, setI] = useState(0)
  const ind = primaryIndustries[i]
  const related = projects.filter((p) => ind.related.includes(p.slug))
  const more = industries.filter((x) => !x.primary)

  return (
    <section className="sec relative overflow-hidden transition-colors duration-700 [transition-timing-function:var(--ease-io)]" style={{ background: ind.bg, color: ind.fg }} aria-labelledby="ind-h">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-4 gap-y-10">
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow mb-5">Industries we work in</p>
            <Reveal kind="lines">
              <h2 id="ind-h" className="display h-md">
                <span className="mask"><span>Creative for</span></span>
                <span className="mask"><span>every kind</span></span>
                <span className="mask"><span>of <em className="serif-i">ambition.</em></span></span>
              </h2>
            </Reveal>
            <Stroke className="mt-3 h-10 w-40" color="currentColor" />

            <ul className="mt-10 grid gap-1" role="tablist" aria-label="Industries">
              {primaryIndustries.map((x, k) => (
                <li key={x.slug}>
                  <button
                    role="tab" aria-selected={i === k} onClick={() => setI(k)} onMouseEnter={() => setI(k)}
                    className={`group flex w-full items-center justify-between border-b border-current/20 py-3 text-left transition-all duration-500 ${i === k ? "pl-4 opacity-100" : "opacity-50 hover:opacity-80"}`}
                  >
                    <span className="display text-[clamp(1.5rem,3vw,2.6rem)]">{x.short}</span>
                    <span className="mono">{i === k ? "→" : `0${k + 1}`}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            <div className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[5/4]">
              {primaryIndustries.map((x, k) => (
                <Image key={x.slug} src={x.image!.src} alt={x.image!.alt} fill sizes="(max-width:1024px) 100vw, 50vw"
                  className={`object-cover transition-all duration-1000 [transition-timing-function:var(--ease)] ${i === k ? "scale-100 opacity-100" : "scale-110 opacity-0"}`} />
              ))}
              <div className="absolute left-5 top-5 overflow-hidden">
                <p key={ind.slug} className="display animate-[rise_.7s_var(--ease)] bg-cream px-3 py-2 text-ink text-[clamp(1rem,2vw,1.6rem)]">{ind.name}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
              <p className="max-w-md text-sm leading-relaxed opacity-80">{ind.intro}</p>
              <div className="flex flex-wrap items-center gap-3">
                {related.map((p) => (
                  <Link key={p.slug} href={`/work/${p.slug}`} className="tag border-current hover:bg-current/10">{p.mark}</Link>
                ))}
                <Link href={`/industries/${ind.slug}`} className="link-u text-sm font-semibold">Explore {ind.short} →</Link>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-14 text-sm opacity-80">
          <span className="font-semibold">+ Also at home in </span>
          {more.map((m, k) => (
            <span key={m.slug}><Link href={`/industries/${m.slug}`} className="link-u">{m.short}</Link>{k < more.length - 1 ? ", " : "."}</span>
          ))}
        </p>
      </div>
      <style>{`@keyframes rise{from{transform:translateY(110%)}to{transform:translateY(0)}}`}</style>
    </section>
  )
}
