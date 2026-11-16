import { Reveal } from "@/components/reveal"
import type { ReactNode } from "react"

/** Shared editorial page opener: eyebrow, oversized title, optional lede and aside. */
export function PageHead({ eyebrow, title, lede, aside, dark, count }: { eyebrow: string; title: ReactNode; lede?: ReactNode; aside?: ReactNode; dark?: boolean; count?: string }) {
  return (
    <header className={`${dark ? "dark" : ""} pt-[calc(var(--nav-h)+3rem)] pb-12 md:pt-[calc(var(--nav-h)+5rem)] md:pb-16`}>
      <div className="wrap grid grid-cols-12 gap-x-4 gap-y-8">
        <div className="cq col-span-12 lg:col-span-8">
          <p className="eyebrow mb-5">{eyebrow} {count && <span className="mono opacity-60">({count})</span>}</p>
          <Reveal kind="lines"><h1 className="display h-fit">{title}</h1></Reveal>
        </div>
        {(lede || aside) && (
          <Reveal className="col-span-12 self-end lg:col-span-4" delay={.15}>
            {lede && <p className="lede">{lede}</p>}
            {aside}
          </Reveal>
        )}
      </div>
    </header>
  )
}
