import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { PageHead } from "@/components/page-head"
import { Reveal } from "@/components/reveal"
import { Approach } from "@/components/home/approach"
import { CTA } from "@/components/cta"
import { Stroke } from "@/components/stroke"

export const metadata: Metadata = { title: "Studio", description: "ADSBYNJ is an independent creative company — strategists, designers, filmmakers and technologists under one roof." }

export default function StudioPage() {
  const pillars = [
    ["Strategy first", "We don't open the design file until we can say, in one sentence, why this brand should win."],
    ["Craft, obsessively", "Type, light, timing. The details nobody can name are the ones everybody feels."],
    ["Build what we design", "Websites, films, 3D worlds — we ship the thing, not a deck about the thing."],
    ["Stay in the room", "Launch is the beginning. We run the socials, read the numbers and keep the brand moving."],
  ]
  return (
    <>
      <PageHead eyebrow="The studio" title={<><span className="mask"><span>ADSBYNJ</span></span><span className="mask"><span className="serif-i text-red">Studio.</span></span></>}
        lede="An independent creative company. A multidisciplinary team of creatives, strategists, designers, filmmakers and technologists driven by one belief — bold, meaningful brands move culture." />

      <section className="wrap pb-20">
        <Reveal kind="clip" className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] md:aspect-[21/9]">
          <Image src="/images/studio/space.jpg" alt="The studio space" fill priority sizes="100vw" className="object-cover" />
        </Reveal>
      </section>

      <section className="sec pt-0">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-12">
          <div className="col-span-12 md:col-span-4">
            <p className="eyebrow mb-5">Philosophy</p>
            <Reveal kind="lines"><h2 className="display h-md"><span className="mask"><span>Good ideas</span></span><span className="mask"><span>deserve better</span></span><span className="mask"><span><em className="serif-i">execution.</em></span></span></h2></Reveal>
            <Stroke className="mt-4 h-12 w-44" />
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <Reveal className="prose">
              <p>ADSBYNJ exists for the founder, the marketing lead, the small team with a big thing to promote and no patience for six vendors who don't talk to each other.</p>
              <p>We do the whole thing: positioning and identity, the complete website, Instagram handling and social media branding, the creatives and content, the films and the ads. One team, one standard, one phone number.</p>
              <p>We're independent on purpose. No holding company, no account layers, no juniors hidden behind the pitch team. The people you meet are the people who make the work.</p>
            </Reveal>
            <div className="mt-12 grid gap-6 sm:grid-cols-2">
              {pillars.map(([t, d], i) => (
                <Reveal key={t} delay={i * .06} className="rule pt-5"><p className="display text-xl">{t}</p><p className="mt-2 text-sm leading-relaxed opacity-70">{d}</p></Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Approach />

      <section className="sec">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-10">
          <div className="col-span-12 md:col-span-5">
            <p className="eyebrow mb-5">Team & collaborators</p>
            <h2 className="display h-md">Small core. <em className="serif-i">Wide</em> circle.</h2>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <p className="text-[1.08rem] leading-relaxed">A tight in-house team across strategy, design, motion, social and development, extended by a trusted network of photographers, directors, 3D artists, writers and developers we bring in per project. Team profiles will be published here as they are confirmed — we don't list people who aren't on the work.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/studio/careers" className="btn">Careers & collaborations <span className="arw">↗</span></Link>
              <Link href="/museum" className="btn ghost" data-cursor="Walk">Walk the museum</Link>
            </div>
          </div>
        </div>
      </section>
      <CTA compact />
    </>
  )
}
