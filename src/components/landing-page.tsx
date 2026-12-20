import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getLanding } from "@/data/landing"
import { getProject, type Project } from "@/data/projects"
import { getService } from "@/data/services"
import { site } from "@/data/site"
import { Reveal } from "@/components/reveal"
import { Stroke } from "@/components/stroke"
import { CTA } from "@/components/cta"
import { QuickContact } from "@/components/quick-contact"

export function landingMetadata(slug: string): Metadata {
  const l = getLanding(slug)
  if (!l) return {}
  return {
    title: l.metaTitle,
    description: l.metaDescription,
    alternates: { canonical: `/${l.slug}` },
    openGraph: { title: `${l.metaTitle} | ${site.name}`, description: l.metaDescription, url: `${site.url}/${l.slug}` },
  }
}

/** Shared template for the focused outreach / search landing pages. */
export function LandingPage({ slug }: { slug: string }) {
  const l = getLanding(slug)
  if (!l) notFound()
  const service = getService(l.service)
  const work = l.work.map(getProject).filter((p): p is Project => !!p)
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: l.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  }
  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: l.metaTitle,
    description: l.metaDescription,
    url: `${site.url}/${l.slug}`,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: "Worldwide",
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([serviceLd, faqLd]) }} />

      <header className="relative isolate overflow-hidden pt-[var(--nav-h)]" style={{ background: l.color, color: l.fg }}>
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-8 pb-16 pt-14 md:pb-24 md:pt-24">
          <div className="cq col-span-12 lg:col-span-8">
            <p className="eyebrow on-color mb-5">{l.eyebrow}</p>
            <Reveal kind="lines">
              <h1 className="display h-fit">
                <span className="mask"><span>{l.title[0]}</span></span>
                <span className="mask"><span>{l.title[1]} <em className="serif-i">{l.title[2]}</em></span></span>
              </h1>
            </Reveal>
          </div>
          <Reveal className="col-span-12 self-end lg:col-span-4" delay={.15}>
            <p className="lede">{l.lede}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact" className={`btn ${l.fg === "#171717" ? "" : "cream"}`}>Get a quote <span className="arw">↗</span></Link>
            </div>
          </Reveal>
        </div>
        <Stroke className="pointer-events-none absolute -right-10 bottom-8 -z-10 hidden h-24 w-56 rotate-[10deg] opacity-50 md:block" color="currentColor" />
      </header>

      {/* the problems we solve */}
      <section className="sec" aria-labelledby="pain-h">
        <div className="wrap">
          <p className="eyebrow mb-5">Sound familiar?</p>
          <h2 id="pain-h" className="sr-only">Common problems</h2>
          <div className="grid grid-cols-12 gap-4">
            {l.pains.map((p, i) => (
              <Reveal key={p.title} delay={i * .08} className="col-span-12 md:col-span-4">
                <div className="rule pt-5">
                  <span className="mono opacity-50">0{i + 1}</span>
                  <p className="display mt-3 text-2xl">{p.title}</p>
                  <p className="mt-2 leading-relaxed opacity-75">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* what's included */}
      <section className="dark sec" aria-labelledby="inc-h">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-10">
          <div className="col-span-12 md:col-span-5">
            <p className="eyebrow mb-5">What you get</p>
            <h2 id="inc-h" className="display h-md">Everything, <em className="serif-i text-red">handled.</em></h2>
            {service && <Link href={`/services/${service.slug}`} className="btn cream mt-8">About {service.name} <span className="arw">↗</span></Link>}
          </div>
          <ul className="col-span-12 grid md:col-span-6 md:col-start-7">
            {l.includes.map((it, i) => (
              <li key={it} className="rule flex items-baseline gap-5 py-4"><span className="mono opacity-50">0{i + 1}</span><span className="text-[1.1rem] font-medium">{it}</span></li>
            ))}
          </ul>
        </div>
      </section>

      {work.length > 0 && (
        <section className="sec" aria-labelledby="lp-work-h">
          <div className="wrap">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
              <h2 id="lp-work-h" className="eyebrow">{work.every((p) => p.kind === "client") ? "Recent work" : "From the studio"}</h2>
              <Link href="/work" className="link-u text-sm font-semibold">All work ↗</Link>
            </div>
            <div className="grid grid-cols-12 gap-4">
              {work.map((p) => (
                <Link key={p.slug} href={`/work/${p.slug}`} className="group col-span-12 md:col-span-6" data-cursor="View">
                  <div className="card-img relative aspect-[5/4]" style={{ background: p.theme.bg }}>
                    <Image src={p.hero.src} alt={p.hero.alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.03]" />
                    <span className={`tag solid absolute left-4 top-4 ${p.kind === "client" ? "border-red bg-red text-cream" : "border-ink bg-ink text-cream"}`}>{p.kind === "client" ? "Live" : "Concept"}</span>
                  </div>
                  <div className="mt-4 flex items-baseline justify-between gap-4"><h3 className="display text-3xl">{p.mark}</h3><span className="text-sm opacity-70">{p.live?.category ?? `Concept Lab · ${p.industry}`}</span></div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="sec pt-0" aria-labelledby="faq-h">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-8">
          <div className="col-span-12 md:col-span-4">
            <p className="eyebrow mb-5">Questions</p>
            <h2 id="faq-h" className="display h-sm">Good to <em className="serif-i text-red">know.</em></h2>
            <QuickContact className="mt-8" />
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            {l.faqs.map((f) => (
              <details key={f.q} className="rule group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[1.1rem] font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}<span className="mono shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 max-w-[60ch] leading-relaxed opacity-75">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CTA compact />
    </>
  )
}
