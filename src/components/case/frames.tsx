import type { ReactNode } from "react"

/** A minimal desktop browser window around a screenshot or live preview. */
export function BrowserFrame({ label, children, className = "" }: { label?: string; children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-[14px] bg-[#faf8f4] shadow-[0_30px_80px_rgba(0,0,0,.35)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-black/10 px-4 py-3" aria-hidden="true">
        <span className="flex gap-1.5">
          <i className="block h-2.5 w-2.5 rounded-full bg-[#ed6a5e]" />
          <i className="block h-2.5 w-2.5 rounded-full bg-[#f5bf4f]" />
          <i className="block h-2.5 w-2.5 rounded-full bg-[#61c554]" />
        </span>
        {label && <span className="mx-auto truncate rounded-full bg-black/[.06] px-4 py-1 text-[.7rem] text-black/55">{label}</span>}
      </div>
      <div className="relative">{children}</div>
    </div>
  )
}

/** A phone body around a mobile screenshot or live preview. */
export function PhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative rounded-[42px] bg-[#121212] p-[10px] shadow-[0_30px_80px_rgba(0,0,0,.4)] ${className}`}>
      <span className="absolute left-1/2 top-[18px] z-10 h-[22px] w-[92px] -translate-x-1/2 rounded-full bg-[#121212]" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[32px] bg-white">{children}</div>
    </div>
  )
}
