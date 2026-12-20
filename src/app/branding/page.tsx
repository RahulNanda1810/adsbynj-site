import { LandingPage, landingMetadata } from "@/components/landing-page"

export const metadata = landingMetadata("branding")

export default function Page() {
  return <LandingPage slug="branding" />
}
