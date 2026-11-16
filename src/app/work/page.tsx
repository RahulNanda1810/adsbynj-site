import type { Metadata } from "next"
import { PageHead } from "@/components/page-head"
import { WorkGrid } from "@/components/work-grid"
import { CTA } from "@/components/cta"
import { projects } from "@/data/projects"

export const metadata: Metadata = { title: "Work", description: "Campaigns, identities and brand experiences by ADSBYNJ." }

export default function WorkPage() {
  return (
    <>
      <PageHead
        eyebrow="Work" count={`0${projects.length}`}
        title={<><span className="mask"><span>Work<span className="text-red">.</span></span></span></>}
        lede="A collection of ideas, campaigns and brand experiences we're proud of. Every project here is speculative concept work created by the studio — built as real brand universes to show how we think."
      />
      <WorkGrid />
      <CTA compact />
    </>
  )
}
