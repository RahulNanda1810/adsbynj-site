"use client"
import { useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { workCategories, projectMatchesFilter, type Project } from "@/data/projects"

/** Filterable, searchable project index with varied card sizes. */
export function WorkGrid({ items, label = "project" }: { items: Project[]; label?: string }) {
  const [f, setF] = useState<string>("All")
  const [q, setQ] = useState("")
  const list = useMemo(() => items.filter((p) => projectMatchesFilter(p, f) && (q.trim() === "" || `${p.name} ${p.industry} ${p.services.join(" ")} ${p.tagline}`.toLowerCase().includes(q.toLowerCase()))), [items, f, q])
  const sizes = ["md:col-span-7 aspect-[5/4]", "md:col-span-5 aspect-[4/5]", "md:col-span-4 aspect-square", "md:col-span-4 aspect-[4/5]", "md:col-span-4 aspect-square"]

  return (
    <div>
      <div className="flex flex-col gap-5 border-y border-[color:var(--line)] py-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {workCategories.map((c) => (
            <button key={c} className="chip" aria-pressed={f === c} onClick={() => setF(c)}>{c}</button>
          ))}
        </div>
        <label className="relative block md:w-64">
          <span className="sr-only">Search projects</span>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects…" className="w-full border-b border-[color:var(--line)] bg-transparent py-2 pr-8 text-base outline-none focus:border-red md:text-sm" />
          <span className="pointer-events-none absolute right-0 top-2 text-sm opacity-50">⌕</span>
        </label>
      </div>

      <p className="mono mt-6 opacity-60" aria-live="polite">{list.length} {label}{list.length === 1 ? "" : "s"}</p>

      <div className="mt-6 grid grid-cols-12 gap-x-4 gap-y-12">
        {list.map((p, i) => (
          <article key={p.slug} className={`group col-span-12 ${sizes[i % sizes.length].split(" ")[0]}`}>
            <Link href={`/work/${p.slug}`} data-cursor="View case" className="block">
              <div className={`card-img relative w-full ${sizes[i % sizes.length].split(" ")[1]}`} style={{ background: p.theme.bg }}>
                <Image src={p.hero.src} alt={p.hero.alt} fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
                <Image src={p.secondary.src} alt="" aria-hidden="true" fill sizes="(max-width:768px) 100vw, 50vw" className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <span className="absolute left-4 top-4 flex gap-2"><span className="tag solid border-cream bg-cream text-ink">{p.industry}</span><span className="tag solid border-ink bg-ink text-cream">Concept</span></span>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h2 className="display text-[clamp(1.5rem,2.6vw,2.4rem)] transition-transform duration-500 group-hover:translate-x-1.5">{p.mark}</h2>
                  <p className="mt-1 text-sm opacity-70">{p.services.join(" / ")}</p>
                </div>
                <span className="arrow-pill mt-1 shrink-0 group-hover:bg-ink group-hover:text-cream"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13L13 3M5 3h8v8" /></svg></span>
              </div>
            </Link>
          </article>
        ))}
        {list.length === 0 && <p className="col-span-12 py-20 text-center opacity-60">Nothing matches that yet — try another category or clear the search.</p>}
      </div>
    </div>
  )
}
