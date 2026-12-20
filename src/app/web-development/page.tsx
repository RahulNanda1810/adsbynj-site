import { LandingPage, landingMetadata } from "@/components/landing-page"

export const metadata = landingMetadata("web-development")

export default function Page() {
  return <LandingPage slug="web-development" />
}
