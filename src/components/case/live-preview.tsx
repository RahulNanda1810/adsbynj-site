"use client"
import { useState } from "react"
import Image from "next/image"
import { BrowserFrame, PhoneFrame } from "@/components/case/frames"
import { track } from "@/lib/analytics"
import type { Project } from "@/data/projects"

type Live = NonNullable<Project["live"]>

/**
 * Interactive preview of a live client site. It shows a screenshot until the visitor asks for the
 * real thing, so the case study stays fast and the client's site is only loaded on demand.
 * If the client site refuses to be framed, the "Open in a new tab" link is always there.
 */
export function LivePreview({ live, name }: { live: Live; name: string }) {
  const [view, setView] = useState<"desktop" | "mobile">("desktop")
  const [loaded, setLoaded] = useState(false)

  const start = () => {
    setLoaded(true)
    track("case_study_live_preview", { project: name, view })
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2" role="group" aria-label="Preview size">
          {(["desktop", "mobile"] as const).map((v) => (
            <button key={v} type="button" className="chip capitalize" aria-pressed={view === v} onClick={() => setView(v)}>{v}</button>
          ))}
        </div>
        <a href={live.url} target="_blank" rel="noreferrer" className="link-u text-sm font-semibold">Open {live.label} in a new tab ↗</a>
      </div>

      {view === "desktop" ? (
        <BrowserFrame label={live.label} className="mx-auto max-w-[1200px]">
          <div className="relative aspect-[16/10] w-full bg-white">
            {loaded ? (
              <iframe src={live.url} title={`${name} live website`} loading="lazy" className="absolute inset-0 h-full w-full" referrerPolicy="no-referrer" />
            ) : (
              <Poster src={live.desktop.src} alt={live.desktop.alt} onStart={start} sizes="(max-width:1200px) 100vw, 1200px" />
            )}
          </div>
        </BrowserFrame>
      ) : (
        <PhoneFrame className="mx-auto w-[300px] sm:w-[340px]">
          <div className="relative aspect-[9/19] w-full">
            {loaded ? (
              <iframe src={live.url} title={`${name} live website, mobile view`} loading="lazy" className="absolute inset-0 h-full w-full" referrerPolicy="no-referrer" />
            ) : (
              <Poster src={live.mobile.src} alt={live.mobile.alt} onStart={start} sizes="340px" />
            )}
          </div>
        </PhoneFrame>
      )}
      <p className="mt-4 text-center text-xs opacity-60">Live site, loaded on request. Scroll and click inside the frame to explore it.</p>
    </div>
  )
}

function Poster({ src, alt, onStart, sizes }: { src: string; alt: string; onStart: () => void; sizes: string }) {
  return (
    <button type="button" onClick={onStart} className="group absolute inset-0 block h-full w-full" data-cursor="Play">
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover object-top" />
      <span className="absolute inset-0 grid place-items-center bg-black/0 transition-colors duration-500 group-hover:bg-black/25">
        <span className="btn red pointer-events-none">Explore the live site <span className="arw">↗</span></span>
      </span>
    </button>
  )
}
