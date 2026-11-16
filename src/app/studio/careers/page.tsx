import type { Metadata } from "next"
import { PageHead } from "@/components/page-head"
import { careers } from "@/data/content"
import { site } from "@/data/site"
import { CTA } from "@/components/cta"

export const metadata: Metadata = { title: "Careers", description: "Join ADSBYNJ — roles and freelance collaborations." }

export default function CareersPage() {
  return (
    <>
      <PageHead eyebrow="Careers" title={<><span className="mask"><span>Make work</span></span><span className="mask"><span>worth <em className="serif-i text-red">stealing.</em></span></span></>}
        lede="We hire for taste, speed and kindness, in that order. If you've got work you're proud of, we want to see it — even if there's no open role that fits." />
      <section className="wrap pb-24">
        <ul>
          {careers.map((c) => (
            <li key={c.role} className="rule grid gap-3 py-8 md:grid-cols-12 md:items-center">
              <h2 className="display text-3xl md:col-span-4">{c.role}</h2>
              <p className="mono opacity-60 md:col-span-3">{c.type}</p>
              <p className="text-sm leading-relaxed md:col-span-4">{c.text}</p>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent(`Application: ${c.role}`)}`} className="arrow-pill md:col-span-1 md:justify-self-end hover:bg-ink hover:text-cream" aria-label={`Apply for ${c.role}`}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13L13 3M5 3h8v8" /></svg>
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm opacity-70">Send a portfolio link and a few lines about you to <a className="link-u font-semibold" href={`mailto:${site.email}`}>{site.email}</a>. No cover letters required.</p>
      </section>
      <CTA compact />
    </>
  )
}
