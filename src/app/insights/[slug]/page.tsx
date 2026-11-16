import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { insights, getInsight } from "@/data/content"
import { Reveal } from "@/components/reveal"
import { CTA } from "@/components/cta"

type Params = { params: Promise<{ slug: string }> }
export function generateStaticParams() { return insights.map((i) => ({ slug: i.slug })) }
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const i = getInsight((await params).slug)
  return i ? { title: i.title, description: i.dek } : {}
}

export default async function InsightPage({ params }: Params) {
  const { slug } = await params
  const i = getInsight(slug)
  if (!i) notFound()
  const others = insights.filter((x) => x.slug !== i.slug).slice(0, 3)
  return (
    <>
      <header className="pt-[calc(var(--nav-h)+3rem)] pb-10 md:pt-[calc(var(--nav-h)+5rem)]">
        <div className="wrap grid grid-cols-12 gap-x-4">
          <div className="cq col-span-12 lg:col-span-9">
            <Link href="/insights" className="link-u mb-8 inline-block text-sm font-semibold">← All insights</Link>
            <p className="eyebrow mb-5"><span className="mr-1 inline-block h-2 w-2 rounded-full" style={{ background: i.color }} />{i.category} · {i.read}</p>
            <Reveal kind="lines"><h1 className="display h-fit-sm"><span className="mask"><span>{i.title}</span></span></h1></Reveal>
            <p className="serif-i mt-6 max-w-2xl text-[clamp(1.3rem,2vw,1.8rem)] leading-tight">{i.dek}</p>
          </div>
        </div>
      </header>
      <article className="wrap grid grid-cols-12 gap-x-4 pb-24">
        <aside className="col-span-12 md:col-span-3">
          <p className="mono opacity-50">{new Date(i.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</p>
          <p className="mt-2 text-sm font-semibold">ADSBYNJ Studio</p>
        </aside>
        <div className="prose col-span-12 md:col-span-7 md:col-start-5">{i.body.map((p, k) => <p key={k}>{p}</p>)}</div>
      </article>
      <section className="dark sec">
        <div className="wrap">
          <p className="eyebrow mb-8">Keep reading</p>
          <ul className="grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/insights/${o.slug}`} className="group block rule pt-5"><span className="tag">{o.category}</span><h2 className="display mt-4 text-2xl transition-transform group-hover:translate-x-1">{o.title}</h2></Link></li>
            ))}
          </ul>
        </div>
      </section>
      <CTA compact />
    </>
  )
}
