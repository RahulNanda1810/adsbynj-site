import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { industries, getIndustry } from "@/data/industries"
import { getProject } from "@/data/projects"
import { services } from "@/data/services"
import { Reveal } from "@/components/reveal"
import { CTA } from "@/components/cta"

type Params = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return industries.map((i) => ({ slug: i.slug })) }
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const i = getIndustry((await params).slug)
  return i ? { title: i.name, description: i.intro } : {}
}

export default async function IndustryPage({ params }: Params) {
  const { slug } = await params
  const i = getIndustry(slug)
  if (!i) notFound()
  const related = i.related.map(getProject).filter(Boolean)
  const img = i.image ?? related[0]?.secondary
  const idx = industries.findIndex((x) => x.slug === i.slug)
  const next = industries[(idx + 1) % industries.length]

  return (
    <>
      <header className="relative overflow-hidden pt-[var(--nav-h)]" style={{ background: i.bg, color: i.fg }}>
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-8 pb-16 pt-14 md:min-h-[80svh] md:pt-24">
          <div className="cq col-span-12 flex flex-col justify-end lg:col-span-6">
            <Link href="/industries" className="link-u mb-8 inline-block text-sm font-semibold opacity-80">← All industries</Link>
            <p className="eyebrow on-color mb-5">Industry</p>
            <Reveal kind="lines"><h1 className="display h-fit"><span className="mask"><span>{i.name}</span></span></h1></Reveal>
            <p className="lede mt-8">{i.intro}</p>
          </div>
          {img && (
            <div className="relative col-span-12 lg:col-span-5 lg:col-start-8">
              <Reveal kind="clip" className="relative aspect-[4/5] w-full lg:absolute lg:inset-0 lg:aspect-auto"><Image src={img.src} alt={img.alt} fill priority sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" /></Reveal>
            </div>
          )}
        </div>
      </header>

      <section className="sec">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-12">
          <div className="col-span-12 md:col-span-5">
            <p className="eyebrow mb-6">What we typically make for {i.short.toLowerCase()} brands</p>
            <ul>{i.focus.map((f, k) => <li key={f} className="rule flex items-baseline gap-5 py-4"><span className="mono opacity-50">0{k + 1}</span><span className="text-[1.15rem] font-medium">{f}</span></li>)}</ul>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <p className="eyebrow mb-6">Services that apply</p>
            <ul className="flex flex-wrap gap-2">{services.map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`} className="chip inline-block">{s.name}</Link></li>)}</ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="dark sec">
          <div className="wrap">
            <p className="eyebrow mb-8">Related work</p>
            <div className="grid grid-cols-12 gap-4">
              {related.map((p) => p && (
                <Link key={p.slug} href={`/work/${p.slug}`} className="group col-span-12 md:col-span-6" data-cursor="View">
                  <div className="card-img relative aspect-[5/4]"><Image src={p.hero.src} alt={p.hero.alt} fill sizes="50vw" className="object-cover" /></div>
                  <div className="mt-3 flex items-baseline justify-between"><h3 className="display text-3xl">{p.mark}</h3><span className="text-sm opacity-70">{p.live?.category ?? `Concept Lab · ${p.services.join(" / ")}`}</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      <Link href={`/industries/${next.slug}`} className="group block" style={{ background: next.bg, color: next.fg }}>
        <div className="wrap flex items-center justify-between py-10"><div><p className="eyebrow mb-2">Next industry</p><p className="display h-sm transition-transform duration-500 group-hover:translate-x-2">{next.name}</p></div><span className="text-2xl">→</span></div>
      </Link>
      <CTA compact />
    </>
  )
}
