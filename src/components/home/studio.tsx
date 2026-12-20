import Image from "next/image"
import Link from "next/link"
import { Reveal } from "@/components/reveal"
import { Stroke } from "@/components/stroke"

export function Studio() {
  return (
    <section className="sec relative overflow-hidden" aria-labelledby="studio-h">
      <div className="wrap grid grid-cols-12 gap-x-4 gap-y-10">
        <div className="col-span-12 lg:col-span-5">
          <p className="eyebrow mb-5">The studio</p>
          <Reveal kind="lines">
            <h2 id="studio-h" className="display h-md">
              <span className="mask"><span>Good ideas</span></span>
              <span className="mask"><span>deserve better</span></span>
              <span className="mask"><span><em className="serif-i">execution.</em></span></span>
            </h2>
          </Reveal>
          <Reveal className="mt-8 grid gap-5 text-[1.02rem] leading-relaxed" delay={.1}>
            <p>ADSBYNJ is an independent creative and technology studio based in Chennai, India. We bring design, development and content together to help businesses establish a distinctive digital presence.</p>
            <p>From a brand&apos;s first website to its next creative campaign, we work closely with businesses to turn ideas into experiences people remember.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/studio" className="btn">About the studio <span className="arw">↗</span></Link>
              <Link href="/museum" className="btn ghost" data-cursor="Walk">Walk the museum</Link>
            </div>
          </Reveal>
        </div>
        <div className="relative col-span-12 lg:col-span-6 lg:col-start-7">
          <Reveal kind="clip" className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px]">
            <Image src="/images/studio/space.jpg" alt="A cream loft with a red sofa and a wall of campaign prints" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </Reveal>
          <Stroke className="absolute -bottom-8 -left-8 h-20 w-44 rotate-[-8deg]" />
          <div className="mt-8 grid grid-cols-3 gap-4 text-sm">
            {[["Design + code", "Brand, web and content together."], ["Independent", "No holding company, no layers."], ["Hands-on", "Close, direct collaboration."]].map(([t, d]) => (
              <div key={t} className="rule pt-4"><p className="font-semibold">{t}</p><p className="mt-1 opacity-65">{d}</p></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
