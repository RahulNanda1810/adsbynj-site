import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { PageHead } from "@/components/page-head"
import { WorkGrid } from "@/components/work-grid"
import { CTA } from "@/components/cta"
import { Reveal } from "@/components/reveal"
import { clientProjects, conceptProjects } from "@/data/projects"

export const metadata: Metadata = {
  title: "Work — websites and brand projects",
  description: "Live client websites built by ADSBYNJ, including TryOrca and CoreFrame Technologies, plus speculative brand work from our Concept Lab.",
  alternates: { canonical: "/work" },
}

export default function WorkPage() {
  return (
    <>
      <PageHead
        eyebrow="Work" count={`0${clientProjects.length + conceptProjects.length}`}
        title={<><span className="mask"><span>Work<span className="text-red">.</span></span></span></>}
        lede="Live websites we've designed and built for real businesses — followed by the Concept Lab, where we build speculative brand worlds to stretch our craft."
      />

      <section className="wrap pb-24" aria-labelledby="client-h">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[color:var(--line)] pb-5">
          <h2 id="client-h" className="eyebrow">Client work <span className="mono opacity-60">(0{clientProjects.length})</span></h2>
          <p className="text-sm opacity-60">Live websites · real clients</p>
        </div>
        <div className="mt-10 grid grid-cols-12 gap-x-4 gap-y-14">
          {clientProjects.map((p, i) => (
            <Reveal key={p.slug} delay={i * .08} className={`col-span-12 md:col-span-6 ${i % 2 ? "md:mt-24" : ""}`}>
              <article className="group">
                <Link href={`/work/${p.slug}`} data-cursor="View case" className="block">
                  <div className="card-img relative aspect-[16/13] w-full" style={{ background: p.theme.bg }}>
                    <Image src={p.hero.src} alt={p.hero.alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    <span className="absolute left-4 top-4 flex gap-2">
                      <span className="tag solid border-cream bg-cream text-ink">{p.industry}</span>
                      <span className="tag solid border-red bg-red text-cream">Live</span>
                    </span>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="display text-[clamp(1.8rem,3.4vw,3rem)] transition-transform duration-500 group-hover:translate-x-1.5">{p.mark}</h3>
                      <p className="mt-1 text-sm opacity-70">{p.live?.category}</p>
                    </div>
                    <span className="arrow-pill mt-1 shrink-0 group-hover:bg-ink group-hover:text-cream"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13L13 3M5 3h8v8" /></svg></span>
                  </div>
                </Link>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="concept-lab" className="wrap scroll-mt-28 pb-24" aria-labelledby="lab-h">
        <div className="grid grid-cols-12 gap-x-4 gap-y-6 pb-10">
          <div className="col-span-12 md:col-span-7">
            <p className="eyebrow mb-5">Concept Lab <span className="mono opacity-60">(0{conceptProjects.length})</span></p>
            <h2 id="lab-h" className="display h-md">Ideas we built <em className="serif-i text-red">for fun.</em></h2>
          </div>
          <p className="col-span-12 self-end text-sm leading-relaxed opacity-70 md:col-span-4 md:col-start-9">Speculative brand projects created by the studio to explore identity, campaign and content ideas. They are not client engagements, and no results are claimed.</p>
        </div>
        <WorkGrid items={conceptProjects} label="concept" />
      </section>
      <CTA compact />
    </>
  )
}
