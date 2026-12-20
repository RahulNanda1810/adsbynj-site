import Link from "next/link"
import { site } from "@/data/site"
import { services } from "@/data/services"
import { industries } from "@/data/industries"
import { landings } from "@/data/landing"
import { Wordmark } from "@/components/wordmark"

export function Footer() {
  return (
    <footer className="dark relative overflow-hidden">
      <div className="wrap pt-16 pb-8">
        <div className="grid12 border-b border-[color:var(--line)] pb-12">
          <div className="col-span-12 md:col-span-5">
            <Wordmark size={34} />
            <p className="mt-6 max-w-sm text-[.95rem] leading-relaxed opacity-70">{site.tagline}. {site.statement}</p>
            <a href={`mailto:${site.email}`} className="link-u mt-6 inline-block text-lg font-semibold">{site.email}</a>
          </div>
          <div className="col-span-6 md:col-span-2 md:col-start-7">
            <p className="eyebrow bare mb-4 opacity-50">Studio</p>
            <ul className="grid gap-2 text-sm">
              {site.nav.map((n) => <li key={n.href}><Link className="link-u" href={n.href}>{n.label}</Link></li>)}
              <li><Link className="link-u" href="/studio/careers">Careers</Link></li>
              <li><Link className="link-u" href="/contact">Contact</Link></li>
              <li><Link className="link-u" href="/museum">The museum ↗</Link></li>
            </ul>
          </div>
          <div className="col-span-6 md:col-span-2">
            <p className="eyebrow bare mb-4 opacity-50">Services</p>
            <ul className="grid gap-2 text-sm">
              {services.map((s) => <li key={s.slug}><Link className="link-u" href={`/services/${s.slug}`}>{s.name}</Link></li>)}
            </ul>
            <p className="eyebrow bare mb-4 mt-8 opacity-50">Solutions</p>
            <ul className="grid gap-2 text-sm">
              {landings.map((l) => <li key={l.slug}><Link className="link-u" href={`/${l.slug}`}>{l.label}</Link></li>)}
            </ul>
          </div>
          <div className="col-span-12 md:col-span-2">
            <p className="eyebrow bare mb-4 opacity-50">Industries</p>
            <ul className="grid gap-2 text-sm">
              {industries.map((i) => <li key={i.slug}><Link className="link-u" href={`/industries/${i.slug}`}>{i.short}</Link></li>)}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs opacity-70 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {site.social.map((s) => <li key={s.label}><a className="link-u" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}
          </ul>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link className="link-u" href="/privacy">Privacy policy</Link>
            <Link className="link-u" href="/terms">Terms</Link>
            <span>© {new Date().getFullYear()} {site.name}. Concept Lab projects are speculative work.</span>
          </div>
        </div>
      </div>
      <div className="display pointer-events-none select-none px-[var(--gutter)] text-[clamp(4rem,19vw,22rem)] leading-[.78] text-cream opacity-[.06]" aria-hidden="true">ADSBYNJ</div>
    </footer>
  )
}
