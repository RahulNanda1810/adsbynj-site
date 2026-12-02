import Link from "next/link"
import { site } from "@/data/site"
import { Reveal } from "@/components/reveal"
import { Stroke } from "@/components/stroke"
import { Magnetic } from "@/components/magnetic"

export function CTA({ compact }: { compact?: boolean }) {
  return (
    <section className={`red-bg relative isolate overflow-hidden ${compact ? "py-20" : "sec"}`} aria-labelledby="cta-h">
      <div className="wrap relative">
        <Reveal kind="lines">
          <h2 id="cta-h" className={`display ${compact ? "h-md" : "h-lg"}`}>
            <span className="mask"><span>Let&apos;s make</span></span>
            <span className="mask"><span>something</span></span>
            <span className="mask"><span className="text-ink">impossible</span></span>
            <span className="mask"><span>to <em className="serif-i">ignore.</em></span></span>
          </h2>
        </Reveal>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Magnetic><Link href="/contact" className="btn cream">Start a project <span className="arw">↗</span></Link></Magnetic>
          <a href={`mailto:${site.email}`} className="link-u text-lg font-semibold">{site.email}</a>
        </div>
        <Stroke className="pointer-events-none absolute -right-10 top-0 -z-10 hidden h-32 w-72 rotate-[14deg] opacity-40 md:block" color="var(--ink)" width={4} />
      </div>
    </section>
  )
}
