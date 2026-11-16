import { testimonials } from "@/data/content"
import { Reveal } from "@/components/reveal"

/** Editorial testimonial block — quotes attributed by role only. */
export function Testimonials() {
  return (
    <section className="sec" aria-labelledby="test-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="eyebrow">Words from partners</p>
          <span className="mono opacity-50">(03)</span>
        </div>
        <h2 id="test-h" className="sr-only">Testimonials</h2>
        <div className="mt-10 grid grid-cols-12 gap-x-4 gap-y-10">
          {testimonials.map((t, i) => (
            <Reveal key={i} delay={i * .1} className={`col-span-12 md:col-span-4 ${i === 1 ? "md:mt-16" : ""}`}>
              <blockquote className="rule pt-6">
                <p className="serif-i text-[clamp(1.4rem,2.2vw,2rem)] leading-[1.15]">“{t.quote}”</p>
                <footer className="mt-6 flex items-center justify-between text-xs">
                  <span className="font-semibold">{t.name}</span>
                  <span className="opacity-50">{t.note}</span>
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
