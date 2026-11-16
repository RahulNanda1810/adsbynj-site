"use client"
import { useState } from "react"
import Link from "next/link"
import { insights } from "@/data/content"

const cats = ["All", "Branding", "Marketing", "Design", "Creative Technology", "Campaign Breakdown"] as const

export function InsightsList() {
  const [c, setC] = useState<string>("All")
  const list = insights.filter((i) => c === "All" || i.category === c)
  return (
    <section className="wrap pb-24">
      <div className="flex flex-wrap gap-2 border-y border-[color:var(--line)] py-5" role="group" aria-label="Filter insights">
        {cats.map((x) => <button key={x} className="chip" aria-pressed={c === x} onClick={() => setC(x)}>{x}</button>)}
      </div>
      <ul className="mt-4">
        {list.map((i, k) => (
          <li key={i.slug}>
            <Link href={`/insights/${i.slug}`} className="group rule grid gap-3 py-8 md:grid-cols-12 md:items-baseline" data-cursor="Read">
              <span className="mono opacity-50 md:col-span-2">{new Date(i.date).toLocaleDateString("en-GB", { month: "short", year: "numeric" })} · {i.read}</span>
              <h2 className="display text-[clamp(1.5rem,3vw,2.8rem)] transition-transform duration-500 group-hover:translate-x-2 md:col-span-7">
                <span className="mr-3 inline-block h-[.5em] w-[.5em] rounded-full align-middle" style={{ background: i.color }} aria-hidden="true" />{i.title}
              </h2>
              <span className="tag md:col-span-2 md:justify-self-end">{i.category}</span>
              <span className="hidden text-xl md:col-span-1 md:block md:justify-self-end">{String(k + 1).padStart(2, "0")}</span>
              <p className="text-sm leading-relaxed opacity-70 md:col-span-7 md:col-start-3">{i.dek}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
