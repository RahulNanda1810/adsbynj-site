import type { Metadata } from "next"
import { PageHead } from "@/components/page-head"
import { site } from "@/data/site"

export const metadata: Metadata = { title: "Terms" }

export default function Terms() {
  return (
    <>
      <PageHead eyebrow="Legal" title={<span className="mask"><span>Terms of <em className="serif-i">use.</em></span></span>} />
      <section className="wrap prose max-w-3xl pb-24">
        <p><em>Last updated: November 2026. Template wording — review before launch.</em></p>
        <h2>Use of this site</h2>
        <p>Content on this site — text, imagery, film, code and design — belongs to ADSBYNJ unless stated otherwise and may not be reproduced without permission.</p>
        <h2>Concept work</h2>
        <p>Projects in the Concept Lab are speculative concepts created to demonstrate capability. They are not client engagements and no commercial results are claimed. Client projects are labelled as such and link to the live website.</p>
        <h2>Enquiries</h2>
        <p>Sending an enquiry does not create a contract. Project terms, scope and fees are agreed in writing per engagement.</p>
        <h2>Contact</h2>
        <p>Questions about these terms: <a href={`mailto:${site.email}`}>{site.email}</a>.</p>
      </section>
    </>
  )
}
