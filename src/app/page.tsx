import { Hero } from "@/components/home/hero"
import { Ticker } from "@/components/ticker"
import { SelectedWork } from "@/components/home/selected-work"
import { Industries } from "@/components/home/industries"
import { Services } from "@/components/home/services"
import { Studio } from "@/components/home/studio"
import { Approach } from "@/components/home/approach"
import { Testimonials } from "@/components/home/testimonials"
import { CTA } from "@/components/cta"
import { site } from "@/data/site"

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker items={site.ticker} />
      <SelectedWork />
      <Industries />
      <Services />
      <Studio />
      <Approach />
      <Testimonials />
      <CTA />
    </>
  )
}
