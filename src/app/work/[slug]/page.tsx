import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { projects, getProject } from "@/data/projects"
import { Reveal } from "@/components/reveal"
import { Stroke } from "@/components/stroke"
import { CTA } from "@/components/cta"
import { ClientCase } from "@/components/case/client-case"

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() { return projects.map((p) => ({ slug: p.slug })) }
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProject((await params).slug)
  if (!p) return {}
  const title = p.kind === "client" ? `${p.name} website — case study` : `${p.name} — ${p.industry} (concept)`
  return { title, description: p.summary, alternates: { canonical: `/work/${p.slug}` }, openGraph: { title, description: p.summary, images: [p.hero.src] } }
}

export default async function CaseStudy({ params }: Params) {
  const { slug } = await params
  const p = getProject(slug)
  if (!p) notFound()
  const idx = projects.findIndex((x) => x.slug === p.slug)
  const next = projects[(idx + 1) % projects.length]
  if (p.kind === "client") return <ClientCase p={p} next={next} />
  const related = projects.filter((x) => x.kind === "concept" && x.slug !== p.slug && (x.industrySlug === p.industrySlug || x.services.some((s) => p.services.includes(s)))).slice(0, 2)

  return (
    <>
      {/* campaign-universe hero: the whole atmosphere takes the project's palette */}
      <header className="relative isolate overflow-hidden pt-[var(--nav-h)]" style={{ background: p.theme.bg, color: p.theme.fg }}>
        <div className="wrap grid min-h-[92svh] grid-cols-12 gap-x-4 pb-12 pt-10">
          <div className="cq col-span-12 flex flex-col justify-end md:col-span-6">
            <Link href="/work#concept-lab" className="link-u mb-10 inline-block text-sm font-semibold opacity-80">← Concept Lab</Link>
            <p className="eyebrow on-color mb-5">Concept Lab · {p.industry} · {p.year}</p>
            <Reveal kind="lines"><h1 className="display h-fit-lg"><span className="mask"><span>{p.mark}</span></span></h1></Reveal>
            <p className="serif-i mt-4 text-[clamp(1.6rem,3vw,2.8rem)]">{p.tagline}</p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {p.services.map((s) => <li key={s} className="tag border-current">{s}</li>)}
            </ul>
          </div>
          <div className="relative col-span-12 mt-10 md:col-span-6 md:mt-0">
            <Reveal kind="clip" className="relative aspect-[4/5] w-full md:absolute md:inset-0 md:aspect-auto">
              <Image src={p.hero.src} alt={p.hero.alt} fill priority sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
            </Reveal>
          </div>
        </div>
        <Stroke className="pointer-events-none absolute -left-6 bottom-6 -z-10 h-24 w-56 opacity-60" color={p.theme.accent} />
      </header>

      <section className="sec">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-12">
          <aside className="col-span-12 md:col-span-3">
            <dl className="grid gap-5 text-sm">
              {[["Client", `${p.name} (concept)`], ["Industry", p.industry], ["Year", p.year], ["Scope", p.services.join(", ")]].map(([k, v]) => (
                <div key={k} className="rule pt-3"><dt className="mono opacity-50">{k}</dt><dd className="mt-1 font-medium">{v}</dd></div>
              ))}
            </dl>
            <p className="mt-8 text-xs leading-relaxed opacity-60">Speculative concept project created by ADSBYNJ. Not a client engagement; no performance figures are claimed.</p>
          </aside>
          <div className="col-span-12 md:col-span-8 md:col-start-5">
            <Reveal><p className="serif-i text-[clamp(1.6rem,3vw,2.8rem)] leading-[1.1]">{p.summary}</p></Reveal>
            <div className="mt-14 grid gap-12">
              {[["The challenge", p.challenge], ["The strategy", p.strategy], ["Creative direction", p.creative]].map(([h, t], i) => (
                <Reveal key={h} delay={i * .05} className="grid gap-3 md:grid-cols-[10rem_1fr]">
                  <h2 className="eyebrow self-start">{h}</h2>
                  <p className="text-[1.08rem] leading-relaxed">{t}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* visual spread */}
      <section className="wrap grid grid-cols-12 gap-4 pb-20">
        <Reveal kind="clip" className="relative col-span-12 aspect-[3/2] overflow-hidden md:col-span-8">
          <Image src={p.secondary.src} alt={p.secondary.alt} fill sizes="(max-width:768px) 100vw, 66vw" className="object-cover" />
        </Reveal>
        <Reveal kind="clip" className="relative col-span-12 aspect-square overflow-hidden md:col-span-4 md:mt-24" delay={.15} style={{ background: p.theme.bg }}>
          {p.product ? <Image src={p.product.src} alt={p.product.alt} fill sizes="33vw" className="object-cover" /> : <Image src={p.hero.src} alt="" fill sizes="33vw" className="object-cover object-top" />}
        </Reveal>
      </section>

      <section className="dark sec">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-12">
          <div className="col-span-12 md:col-span-5">
            <p className="eyebrow mb-5">Execution</p>
            <ol className="grid gap-4">
              {p.execution.map((e, i) => (
                <li key={e} className="rule flex gap-5 pt-4"><span className="mono opacity-50">0{i + 1}</span><span className="text-lg">{e}</span></li>
              ))}
            </ol>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <p className="eyebrow mb-5">Brand applications</p>
            <ul className="flex flex-wrap gap-2">
              {p.applications.map((a) => <li key={a} className="tag border-[color:var(--line)] text-base normal-case tracking-normal">{a}</li>)}
            </ul>
            <p className="eyebrow mb-5 mt-12">Results</p>
            <p className="text-sm leading-relaxed opacity-70">Concept project — outcomes are not claimed. On live engagements this section carries verified results agreed with the client.</p>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="sec">
          <div className="wrap">
            <p className="eyebrow mb-8">Related projects</p>
            <div className="grid grid-cols-12 gap-4">
              {related.map((r) => (
                <Link key={r.slug} href={`/work/${r.slug}`} className="group col-span-12 md:col-span-6" data-cursor="View">
                  <div className="card-img relative aspect-[5/4]"><Image src={r.hero.src} alt={r.hero.alt} fill sizes="50vw" className="object-cover" /></div>
                  <div className="mt-4 flex items-baseline justify-between"><h3 className="display text-3xl">{r.mark}</h3><span className="text-sm opacity-70">{r.industry}</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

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
