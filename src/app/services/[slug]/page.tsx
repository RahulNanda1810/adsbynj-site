import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { services, getService } from "@/data/services"
import { getProject } from "@/data/projects"
import { Glyph } from "@/components/glyph"
import { Reveal } from "@/components/reveal"
import { CTA } from "@/components/cta"

type Params = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })) }
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const s = getService((await params).slug)
  return s ? { title: `${s.name} services`, description: `${s.short} ${s.intro}`.slice(0, 158), alternates: { canonical: `/services/${s.slug}` } } : {}
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params
  const s = getService(slug)
  if (!s) notFound()
  const idx = services.findIndex((x) => x.slug === s.slug)
  const next = services[(idx + 1) % services.length]
  const related = s.related.map(getProject).filter(Boolean)

  return (
    <>
      <header className="pt-[var(--nav-h)]" style={{ background: s.color, color: s.fg }}>
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-8 pb-16 pt-14 md:pt-24">
          <div className="cq col-span-12 lg:col-span-8">
            <Link href="/services" className="link-u mb-8 inline-block text-sm font-semibold opacity-80">← All services</Link>
            <div className="flex items-center gap-4"><Glyph name={s.glyph} className="h-12 w-12" /><span className="mono opacity-60">{s.no} / 0{services.length}</span></div>
            <Reveal kind="lines"><h1 className="display h-fit mt-5"><span className="mask"><span>{s.name}</span></span></h1></Reveal>
          </div>
          <Reveal className="col-span-12 self-end lg:col-span-4" delay={.15}><p className="lede">{s.intro}</p></Reveal>
        </div>
      </header>

      <section className="sec">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-12">
          <div className="col-span-12 md:col-span-6">
            <p className="eyebrow mb-6">What&apos;s included</p>
            <ul className="grid">
              {s.items.map((it, i) => (
                <li key={it} className="rule flex items-baseline gap-5 py-4"><span className="mono opacity-50">0{i + 1}</span><span className="text-[1.15rem] font-medium">{it}</span></li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <p className="eyebrow mb-6">What you get</p>
            <ul className="grid gap-4">
              {s.outcomes.map((o) => <li key={o} className="serif-i text-[clamp(1.4rem,2.2vw,2rem)] leading-tight">— {o}</li>)}
            </ul>
            <div className="mt-10 rounded-[18px] bg-ink p-6 text-cream">
              <p className="text-sm opacity-70">Typical engagement</p>
              <p className="mt-2 text-lg font-semibold">Scoped per project — a one-off build, a launch, or a monthly retainer.</p>
              <Link href="/contact" className="btn cream mt-5">Get a quote <span className="arw">↗</span></Link>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="dark sec">
          <div className="wrap">
            <p className="eyebrow mb-8">Seen in the work</p>
            <div className="grid grid-cols-12 gap-4">
              {related.map((p, i) => p && (
                <Link key={p.slug} href={`/work/${p.slug}`} className={`group col-span-12 ${i === 0 ? "md:col-span-6" : "md:col-span-3"}`} data-cursor="View">
                  <div className={`card-img relative ${i === 0 ? "aspect-[5/4]" : "aspect-[4/5]"}`}><Image src={p.hero.src} alt={p.hero.alt} fill sizes="50vw" className="object-cover" /></div>
                  <div className="mt-3 flex items-baseline justify-between"><h3 className="display text-2xl">{p.mark}</h3><span className="text-xs opacity-60">{p.industry}</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Link href={`/services/${next.slug}`} className="group block" style={{ background: next.color, color: next.fg }}>
        <div className="wrap flex items-center justify-between py-10">
          <div><p className="eyebrow mb-2">Next service</p><p className="display h-sm transition-transform duration-500 group-hover:translate-x-2">{next.name}</p></div>
          <Glyph name={next.glyph} className="h-10 w-10 transition-transform duration-700 group-hover:rotate-12" />
        </div>
      </Link>
      <CTA compact />
    </>
  )
}
