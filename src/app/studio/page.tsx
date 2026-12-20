import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { PageHead } from "@/components/page-head"
import { Reveal } from "@/components/reveal"
import { Approach } from "@/components/home/approach"
import { CTA } from "@/components/cta"
import { Stroke } from "@/components/stroke"

export const metadata: Metadata = {
  title: "Studio — an independent creative and technology studio in Chennai",
  description: "ADSBYNJ is an independent creative and technology studio based in Chennai, India, bringing design, development and content together.",
  alternates: { canonical: "/studio" },
}

export default function StudioPage() {
  const pillars = [
    ["Strategy first", "We don't open the design file until we can say, in one sentence, why this brand should win."],
    ["Craft, obsessively", "Type, light, timing. The details nobody can name are the ones everybody feels."],
    ["Build what we design", "Websites, content, 3D worlds — we ship the thing, not a deck about the thing."],
    ["Stay close", "Launch is the beginning. We keep improving the site and the content after it goes live."],
  ]
  return (
    <>
      <PageHead eyebrow="The studio" title={<><span className="mask"><span>ADSBYNJ</span></span><span className="mask"><span className="serif-i text-red">Studio.</span></span></>}
        lede="An independent creative and technology studio based in Chennai, India." />

      <section className="wrap pb-20">
        <Reveal kind="clip" className="relative aspect-[16/9] w-full overflow-hidden rounded-[6px] md:aspect-[21/9]">
          <Image src="/images/studio/space.jpg" alt="A cream loft with a red sofa and campaign prints on the wall" fill priority sizes="100vw" className="object-cover" />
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
              <p>ADSBYNJ is an independent creative and technology studio based in Chennai, India.</p>
              <p>We bring design, development and content together to help businesses establish a distinctive digital presence.</p>
              <p>From a brand&apos;s first website to its next creative campaign, we work closely with businesses to turn ideas into experiences people remember.</p>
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
            <p className="eyebrow mb-5">See the work</p>
            <h2 className="display h-md">Real sites. <em className="serif-i">Live</em> now.</h2>
          </div>
          <div className="col-span-12 md:col-span-6 md:col-start-7">
            <p className="text-[1.08rem] leading-relaxed">The best way to judge a studio is by what it has shipped. Explore the websites we&apos;ve built for clients like TryOrca and CoreFrame Technologies, or walk through our 3D museum.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/work" className="btn">See the work <span className="arw">↗</span></Link>
              <Link href="/museum" className="btn ghost" data-cursor="Walk">Walk the museum</Link>
            </div>
          </div>
        </div>
      </section>
      <CTA compact />
    </>
  )
}
