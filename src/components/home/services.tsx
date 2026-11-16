import Link from "next/link"
import { services } from "@/data/services"
import { ServiceCard } from "@/components/service-card"
import { Reveal } from "@/components/reveal"

/** Nine capability cards in an asymmetric desktop arrangement; a swipeable row on mobile. */
export function Services() {
  const span = ["md:col-span-5 md:row-span-2", "md:col-span-4", "md:col-span-3", "md:col-span-4", "md:col-span-3", "md:col-span-4", "md:col-span-3", "md:col-span-5", "md:col-span-4"]
  return (
    <section className="sec" aria-labelledby="svc-h">
      <div className="wrap">
        <div className="grid grid-cols-12 gap-x-4 gap-y-6">
          <div className="col-span-12 lg:col-span-7">
            <p className="eyebrow mb-5">Our services <span className="mono opacity-60">(09)</span></p>
            <Reveal kind="lines">
              <h2 id="svc-h" className="display h-md">
                <span className="mask"><span>Everything your</span></span>
                <span className="mask"><span>brand needs to</span></span>
                <span className="mask"><span>move <em className="serif-i text-red">forward.</em></span></span>
              </h2>
            </Reveal>
          </div>
          <Reveal className="col-span-12 self-end lg:col-span-4 lg:col-start-9" delay={.15}>
            <p className="lede">You bring the thing you want to promote. We make all of it — the brand, the complete website, Instagram handling, social media branding, creatives, films, ads. One studio, the whole package.</p>
            <Link href="/services" className="btn ghost mt-6">Explore all services <span className="arw">↗</span></Link>
          </Reveal>
        </div>

        {/* desktop: asymmetric grid */}
        <div className="mt-14 hidden grid-cols-12 gap-4 md:grid">
          {services.map((s, i) => <ServiceCard key={s.slug} s={s} className={span[i]} tall={i === 0} />)}
        </div>
        {/* mobile: swipe row */}
        <div className="-mx-[var(--gutter)] mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[var(--gutter)] pb-4 md:hidden [scrollbar-width:none]">
          {services.map((s) => <ServiceCard key={s.slug} s={s} className="w-[78vw] shrink-0 snap-center" />)}
        </div>
      </div>
    </section>
  )
}
