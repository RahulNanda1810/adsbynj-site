import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { PageHead } from "@/components/page-head"
import { CTA } from "@/components/cta"
import { industries } from "@/data/industries"

export const metadata: Metadata = { title: "Industries", description: "Beauty, fashion, fragrance, technology, food and more — creative for every kind of ambition." }

export default function IndustriesPage() {
  return (
    <>
      <PageHead
        eyebrow="Industries" count={String(industries.length)}
        title={<><span className="mask"><span>Built for</span></span><span className="mask"><span>every <em className="serif-i text-red">category.</em></span></span></>}
        lede="Different industries, distinct creative worlds — and a shared obsession with work that gets noticed."
      />
      <section className="wrap grid grid-cols-12 gap-4 pb-24">
        {industries.map((i, k) => (
          <Link key={i.slug} href={`/industries/${i.slug}`} data-cursor="Explore"
            className={`group relative col-span-12 overflow-hidden rounded-[18px] p-6 transition-transform duration-500 hover:-translate-y-1 ${i.primary ? "min-h-[22rem] md:col-span-6 lg:col-span-4" : "min-h-[11rem] md:col-span-4 lg:col-span-3"} ${k === 0 ? "lg:col-span-8" : ""}`}
            style={{ background: i.bg, color: i.fg }}>
            {i.image && <Image src={i.image.src} alt="" fill sizes="50vw" className="object-cover opacity-90 transition-transform duration-1000 group-hover:scale-105" />}
            {i.image && <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />}
            <div className={`relative flex h-full flex-col justify-between ${i.image ? "text-cream" : ""}`}>
              <span className="mono opacity-70">{String(k + 1).padStart(2, "0")}</span>
              <div className="flex items-end justify-between gap-4">
                <h2 className={`display ${i.primary ? "text-[clamp(1.8rem,3vw,3rem)]" : "text-2xl"}`}>{i.name}</h2>
                <span className="arrow-pill shrink-0"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 13L13 3M5 3h8v8" /></svg></span>
              </div>
            </div>
          </Link>
        ))}
      </section>
      <CTA compact />
    </>
  )
}
