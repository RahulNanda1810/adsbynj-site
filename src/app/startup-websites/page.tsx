import { LandingPage, landingMetadata } from "@/components/landing-page"

export const metadata = landingMetadata("startup-websites")

export default function Page() {
  return <LandingPage slug="startup-websites" />
}
