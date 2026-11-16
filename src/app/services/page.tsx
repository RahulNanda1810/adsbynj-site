import type { Metadata } from "next"
import { PageHead } from "@/components/page-head"
import { ServiceCard } from "@/components/service-card"
import { CTA } from "@/components/cta"
import { Ticker } from "@/components/ticker"
import { services } from "@/data/services"

export const metadata: Metadata = { title: "Services", description: "Branding, complete websites, Instagram handling, social media branding, creatives, films, ads and more — everything a brand needs." }

export default function ServicesPage() {
  const everything = ["Pitch decks", "Email design", "Menus", "Business cards", "Signage", "Merch", "Event branding", "Profile optimisation", "Hashtag & SEO", "Trend edits", "UGC direction", "Newsletters", "AR filters", "3D renders", "Voiceover", "Packaging"]
  return (
    <>
      <PageHead
        eyebrow="Services" count="09"
        title={<><span className="mask"><span>A complete</span></span><span className="mask"><span>creative <em className="serif-i text-red">ecosystem.</em></span></span></>}
        lede="Whatever you want to promote, we make everything for it: the brand, the complete website, Instagram handling and social media branding, the creatives, the content and the campaigns. One team, from idea to impact."
      />
      <Ticker items={["Branding", "Websites", "Social Media", "Instagram", "Creatives", "Content", "Ads", "Films"]} />
      <section className="wrap py-16">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
          {services.map((s, i) => <ServiceCard key={s.slug} s={s} className={["md:col-span-6", "md:col-span-3", "md:col-span-3", "md:col-span-4", "md:col-span-4", "md:col-span-4", "md:col-span-5", "md:col-span-3", "md:col-span-4"][i]} tall={i === 0} />)}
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
