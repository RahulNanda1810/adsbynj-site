import type { Metadata } from "next"
import { PageHead } from "@/components/page-head"
import { site } from "@/data/site"

export const metadata: Metadata = { title: "Privacy policy" }

export default function Privacy() {
  return (
    <>
      <PageHead eyebrow="Legal" title={<span className="mask"><span>Privacy <em className="serif-i">policy.</em></span></span>} />
      <section className="wrap prose max-w-3xl pb-24">
        <p><em>Last updated: November 2026. This is a starting template — have it reviewed for your jurisdiction before launch.</em></p>
        <h2>What we collect</h2>
        <p>When you contact us through the enquiry form we collect the details you give us: name, email, company, project description, budget range and timeline. We use them only to respond to your enquiry.</p>
        <h2>Analytics</h2>
        <p>If analytics are enabled on this site they are privacy-respecting and aggregated. We do not sell data and we do not run third-party advertising trackers.</p>
        <h2>Retention & your rights</h2>
        <p>Enquiry data is kept for as long as needed to handle the conversation and then deleted on request. Email <a href={`mailto:${site.email}`}>{site.email}</a> to access, correct or erase anything we hold about you.</p>
        <h2>Portfolio content</h2>
        <p>Projects in the Concept Lab are speculative work created by ADSBYNJ, and the brand names used in them are fictional. Client projects are real engagements and are labelled as client work.</p>
      </section>
    </>
  )
}
