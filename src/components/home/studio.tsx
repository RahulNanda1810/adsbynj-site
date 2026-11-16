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
            <p>ADSBYNJ is an independent creative company. We think like strategists, work like designers and ship like a production house — brand, campaign, content and code under one roof.</p>
            <p>Most of what we do starts with a founder who has something worth promoting and no time to brief six different vendors. So we are the one vendor: positioning, identity, the complete website, the Instagram, the creatives, the films, the ads.</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/studio" className="btn">About the studio <span className="arw">↗</span></Link>
              <Link href="/museum" className="btn ghost" data-cursor="Walk">Walk the museum</Link>
            </div>
          </Reveal>
        </div>
        <div className="relative col-span-12 lg:col-span-6 lg:col-start-7">
          <Reveal kind="clip" className="relative aspect-[16/10] w-full overflow-hidden rounded-[6px]">
            <Image src="/images/studio/space.jpg" alt="The ADSBYNJ studio: a cream loft with a red sofa and a wall of campaign prints" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
          </Reveal>
          <Stroke className="absolute -bottom-8 -left-8 h-20 w-44 rotate-[-8deg]" />
          <div className="mt-8 grid grid-cols-3 gap-4 text-sm">
            {[["Multidisciplinary", "Strategy, design, film, code."], ["Independent", "No holding company, no layers."], ["Hands-on", "The people you meet do the work."]].map(([t, d]) => (
              <div key={t} className="rule pt-4"><p className="font-semibold">{t}</p><p className="mt-1 opacity-65">{d}</p></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
