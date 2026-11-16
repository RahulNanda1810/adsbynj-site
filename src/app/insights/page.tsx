import type { Metadata } from "next"
import { PageHead } from "@/components/page-head"
import { InsightsList } from "@/components/insights-list"
import { CTA } from "@/components/cta"
import { insights } from "@/data/content"

export const metadata: Metadata = { title: "Insights", description: "Notes on branding, marketing, design, creative technology and campaign breakdowns." }

export default function InsightsPage() {
  return (
    <>
      <PageHead eyebrow="Insights" count={String(insights.length).padStart(2, "0")}
        title={<><span className="mask"><span>Notes from</span></span><span className="mask"><span>the <em className="serif-i text-red">studio.</em></span></span></>}
        lede="Short, opinionated and useful. What we've learned making brands, running feeds and shipping websites." />
      <InsightsList />
      <CTA compact />
    </>
  )
}
