import Image from "next/image"
import Link from "next/link"
import type { Project } from "@/data/projects"
import { site } from "@/data/site"
import { Reveal } from "@/components/reveal"
import { Stroke } from "@/components/stroke"
import { CTA } from "@/components/cta"
import { BrowserFrame, PhoneFrame } from "@/components/case/frames"
import { LivePreview } from "@/components/case/live-preview"
import { TrackedLink } from "@/components/tracked-link"

/** Case study layout for real, live client websites. Concept Lab projects keep the original layout. */
export function ClientCase({ p, next }: { p: Project; next: Project }) {
  const live = p.live!
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: `${p.name} website`,
    description: p.summary,
    url: `${site.url}/work/${p.slug}`,
    image: `${site.url}${p.hero.src}`,
    dateCreated: p.year,
    creator: { "@type": "Organization", name: site.name, url: site.url },
    about: { "@type": "Organization", name: p.name, url: live.url },
  }
  const visit = (label: string, className: string) => (
    <TrackedLink href={live.url} target="_blank" rel="noreferrer" className={className} event="case_study_visit_live" params={{ project: p.slug }} data-cursor="Visit">
      {label} <span className="arw">↗</span>
    </TrackedLink>
  )

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* hero: project name, category and the live link, in the client's palette */}
      <header className="relative isolate overflow-hidden pt-[var(--nav-h)]" style={{ background: p.theme.bg, color: p.theme.fg }}>
        <div className="wrap pb-10 pt-10 md:pt-16">
          <Link href="/work" className="link-u mb-10 inline-block text-sm font-semibold opacity-80">← All work</Link>
          <div className="grid grid-cols-12 gap-x-4 gap-y-8">
            <div className="cq col-span-12 lg:col-span-8">
              <p className="eyebrow on-color mb-5">Client project · {live.category} · {p.year}</p>
              <Reveal kind="lines"><h1 className="display h-fit-lg"><span className="mask"><span>{p.mark}</span></span></h1></Reveal>
              <p className="serif-i mt-4 text-[clamp(1.6rem,3vw,2.8rem)]">{p.tagline}</p>
            </div>
            <div className="col-span-12 self-end lg:col-span-4">
              <p className="lede opacity-85">{p.summary}</p>
              <div className="mt-6 flex flex-wrap gap-3">{visit(`Visit ${live.label}`, "btn cream")}</div>
            </div>
          </div>
        </div>

        {/* full-width website preview */}
        <div className="wrap pb-16 md:pb-24">
          <Reveal kind="clip">
            <BrowserFrame label={live.label}>
              <Image src={live.desktop.src} alt={live.desktop.alt} width={live.desktop.w} height={live.desktop.h} priority sizes="(max-width:1400px) 100vw, 1400px" className="block h-auto w-full" />
            </BrowserFrame>
          </Reveal>
        </div>
        <Stroke className="pointer-events-none absolute -right-8 top-[18%] -z-10 h-24 w-56 opacity-60" color={p.theme.accent} />
      </header>

      {/* overview, problem, solution */}
      <section className="sec">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-12">
          <aside className="col-span-12 md:col-span-3">
            <dl className="grid gap-5 text-sm">
              {[["Client", p.name], ["Industry", p.industry], ["Year", p.year], ["Website", live.label]].map(([k, v]) => (
                <div key={k} className="rule pt-3"><dt className="mono opacity-50">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>
              ))}
            </dl>
          </aside>
          <div className="col-span-12 md:col-span-8 md:col-start-5">
            <Reveal><p className="serif-i text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.12]">{live.overview}</p></Reveal>
            <div className="mt-14 grid gap-12">
              {[["The problem", live.problem], ["The solution", live.solution]].map(([h, t], i) => (
                <Reveal key={h} delay={i * .05} className="grid gap-3 md:grid-cols-[10rem_1fr]">
                  <h2 className="eyebrow self-start">{h}</h2>
                  <p className="text-[1.08rem] leading-relaxed">{t}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* desktop + mobile mockups */}
      <section className="pb-20" aria-label="Desktop and mobile views">
        <div className="wrap">
          <div className="relative overflow-hidden rounded-[22px] px-5 py-12 md:px-14 md:py-20" style={{ background: p.theme.bg }}>
            <div className="grid grid-cols-12 items-center gap-6 md:gap-10">
              <Reveal kind="clip" className="col-span-12 md:col-span-8">
                <BrowserFrame label={live.label}>
                  <Image src={live.desktop.src} alt={live.desktop.alt} width={live.desktop.w} height={live.desktop.h} sizes="(max-width:768px) 100vw, 60vw" className="block h-auto w-full" />
                </BrowserFrame>
              </Reveal>
              <Reveal className="col-span-8 col-start-3 sm:col-span-6 sm:col-start-4 md:col-span-4 md:col-start-auto" delay={.15}>
                <PhoneFrame className="mx-auto max-w-[300px]">
                  <Image src={live.mobile.src} alt={live.mobile.alt} width={live.mobile.w} height={live.mobile.h} sizes="300px" className="block h-auto w-full" />
                </PhoneFrame>
              </Reveal>
            </div>
            <p className="mono mt-10 text-center opacity-60" style={{ color: p.theme.fg }}>Desktop · Mobile</p>
          </div>
        </div>
      </section>

      {/* interactive: optional screen recording, then the live site itself */}
      <section className="dark sec" aria-labelledby="explore-h">
        <div className="wrap">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow mb-5">Explore it</p>
              <h2 id="explore-h" className="display h-md">See it <em className="serif-i text-red">working.</em></h2>
            </div>
            <p className="max-w-xs text-sm opacity-70">Switch between desktop and mobile, then load the real site and click around.</p>
          </div>
          {live.recording && (
            <BrowserFrame label={live.label} className="mx-auto mb-14 max-w-[1200px]">
              <video src={live.recording} autoPlay muted loop playsInline preload="none" poster={live.desktop.src} className="block h-auto w-full" />
            </BrowserFrame>
          )}
          <LivePreview live={live} name={p.name} />
        </div>
      </section>

      {/* scope and stack */}
      <section className="sec">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-12">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow mb-5">Scope of work</p>
            <ol className="grid gap-4">
              {p.execution.map((e, i) => (
                <li key={e} className="rule flex gap-5 pt-4"><span className="mono opacity-50">0{i + 1}</span><span className="text-lg">{e}</span></li>
              ))}
            </ol>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <p className="eyebrow mb-5">Technology</p>
            <ul className="flex flex-wrap gap-2">
              {live.stack.map((s) => <li key={s} className="tag border-[color:var(--line)] text-base normal-case tracking-normal">{s}</li>)}
            </ul>
            <p className="eyebrow mb-5 mt-12">Live website</p>
            <p className="text-sm leading-relaxed opacity-70">The website is live. Visit it to see the latest version.</p>
            <div className="mt-6">{visit(`Visit ${live.label}`, "btn red")}</div>
          </div>
        </div>
      </section>

      <Link href={`/work/${next.slug}`} className="group block overflow-hidden" style={{ background: next.theme.bg, color: next.theme.fg }} data-cursor="Next">
        <div className="wrap flex items-center justify-between py-12">
          <div><p className="eyebrow mb-3">Next project</p><p className="display h-md transition-transform duration-700 group-hover:translate-x-3">{next.mark}</p></div>
          <div className="relative hidden h-32 w-44 overflow-hidden md:block"><Image src={next.hero.src} alt="" fill sizes="20vw" className="object-cover transition-transform duration-700 group-hover:scale-110" /></div>
        </div>
      </Link>
      <CTA compact />
    </>
  )
}
