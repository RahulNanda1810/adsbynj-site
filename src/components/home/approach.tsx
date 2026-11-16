"use client"
import { useEffect, useRef, useState } from "react"
import { process } from "@/data/content"
import { Reveal } from "@/components/reveal"

/** Interactive process timeline: horizontal on desktop (click or scroll into view), vertical on mobile. */
export function Approach() {
  const [active, setActive] = useState(0)
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const items = root.current?.querySelectorAll<HTMLElement>("[data-step]")
    if (!items?.length) return
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step)) })
    }, { rootMargin: "-45% 0px -45% 0px" })
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={root} className="dark sec" aria-labelledby="appr-h">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-5">Our approach</p>
            <Reveal kind="lines"><h2 id="appr-h" className="display h-md"><span className="mask"><span>Strategy. Creativity.</span></span><span className="mask"><span>Technology. <em className="serif-i text-red">Growth.</em></span></span></h2></Reveal>
          </div>
          <p className="max-w-xs text-sm opacity-70">Six stages. Fewer meetings than you&apos;d expect, more work than you&apos;d think.</p>
        </div>

        {/* desktop timeline */}
        <div className="mt-16 hidden md:block">
          <div className="relative h-px w-full bg-[var(--line)]">
            <div className="absolute left-0 top-0 h-px bg-red transition-all duration-700 [transition-timing-function:var(--ease)]" style={{ width: `${((active + 1) / process.length) * 100}%` }} />
          </div>
          <ol className="grid grid-cols-6">
            {process.map((p, i) => (
              <li key={p.no}>
                <button onClick={() => setActive(i)} className={`group w-full pr-6 pt-6 text-left transition-opacity ${active === i ? "opacity-100" : "opacity-45 hover:opacity-80"}`} aria-pressed={active === i}>
                  <span className={`block h-2 w-2 -translate-y-[1.78rem] rounded-full transition-colors ${active === i ? "bg-red" : "bg-cream"}`} />
                  <span className="mono block">{p.no}</span>
                  <span className="display mt-2 block text-[clamp(1.2rem,2vw,1.9rem)]">{p.name}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="mt-10 grid grid-cols-12">
            <p key={active} className="col-span-7 animate-[fadeup_.6s_var(--ease)] text-[clamp(1.2rem,2vw,1.8rem)] leading-snug">{process[active].text}</p>
          </div>
        </div>

        {/* mobile vertical */}
        <ol className="mt-12 grid gap-8 border-l border-[color:var(--line)] pl-6 md:hidden">
          {process.map((p, i) => (
            <li key={p.no} data-step={i} className={`relative transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-50"}`}>
              <span className={`absolute -left-[1.78rem] top-2 h-2.5 w-2.5 rounded-full ${active === i ? "bg-red" : "bg-cream"}`} />
              <span className="mono">{p.no}</span>
              <h3 className="display mt-1 text-2xl">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed opacity-80">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <style>{`@keyframes fadeup{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}`}</style>
    </section>
  )
}
