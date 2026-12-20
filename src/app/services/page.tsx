import type { Metadata } from "next"
import { PageHead } from "@/components/page-head"
import { ServiceCard } from "@/components/service-card"
import { CTA } from "@/components/cta"
import { Ticker } from "@/components/ticker"
import { services } from "@/data/services"

export const metadata: Metadata = {
  title: "Services — websites, branding, creative, video & social",
  description: "Website development, brand identity, creative design, video editing & motion, social media and digital experiences from ADSBYNJ, an independent studio in Chennai.",
  alternates: { canonical: "/services" },
}

export default function ServicesPage() {
  const everything = ["Pitch decks", "Email design", "Menus", "Business cards", "Brochures", "Profile optimisation", "SEO basics", "Trend edits", "Newsletters", "3D renders", "Packaging graphics", "Website care"]
  return (
    <>
      <PageHead
        eyebrow="Services" count={`0${services.length}`}
        title={<><span className="mask"><span>Design, build</span></span><span className="mask"><span>and <em className="serif-i text-red">create.</em></span></span></>}
        lede="Six focused services that bring design, development and content together — so your website, brand and social presence look and work like one business."
      />
      <Ticker items={["Websites", "Branding", "Creatives", "Reels", "Social Media", "3D", "AI Integrations"]} />
      <section className="wrap py-16">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {services.map((s, i) => <ServiceCard key={s.slug} s={s} className={["md:col-span-6", "md:col-span-3", "md:col-span-3", "md:col-span-4", "md:col-span-4", "md:col-span-4"][i]} tall={i === 0} />)}
        </div>
      </section>
      <section className="wrap pb-24">
        <div className="rule grid grid-cols-12 gap-x-4 gap-y-6 pt-8">
          <p className="display col-span-12 text-3xl md:col-span-4">…and everything else<span className="text-red">.</span></p>
          <ul className="col-span-12 flex flex-wrap gap-2 md:col-span-8">
            {everything.map((e) => <li key={e} className="chip cursor-default">{e}</li>)}
          </ul>
        </div>
      </section>
      <CTA compact />
    </>
  )
}
