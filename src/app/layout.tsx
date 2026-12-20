import type { Metadata, Viewport } from "next"
import Script from "next/script"
import { Archivo_Black, Caveat, Instrument_Serif, Inter } from "next/font/google"
import "./globals.css"
import { site } from "@/data/site"
import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { SmoothScroll } from "@/components/smooth-scroll"
import { PageTransition } from "@/components/page-transition"
import { MuseumLaunch } from "@/components/museum-launch"
import { GA_ID } from "@/lib/analytics"

const archivo = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-archivo", display: "swap" })
const instrument = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-instrument", display: "swap" })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const caveat = Caveat({ weight: ["600", "700"], subsets: ["latin"], variable: "--font-caveat", display: "swap" })

const description = "ADSBYNJ is an independent creative and technology studio in Chennai, India, building websites, brand identities and digital experiences for ambitious businesses."

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — Websites, Branding & Digital Experiences | Chennai`, template: `%s | ${site.name}` },
  description,
  openGraph: { siteName: site.name, title: `${site.name} — ${site.statement}`, description, type: "website", locale: "en_IN", url: site.url, images: [{ url: "/images/work/tryorca-mockup.jpg", width: 1600, height: 1600, alt: "A website built by ADSBYNJ shown on desktop and mobile" }] },
  twitter: { card: "summary_large_image", title: `${site.name} — ${site.statement}`, description, images: ["/images/work/tryorca-mockup.jpg"] },
  // Paste the Search Console HTML-tag token into NEXT_PUBLIC_GSC_VERIFICATION to verify the domain.
  verification: process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } : undefined,
}

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: site.name,
  url: site.url,
  logo: `${site.url}/apple-icon.png`,
  image: `${site.url}/images/work/tryorca-mockup.jpg`,
  email: site.email,
  description,
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  areaServed: "Worldwide",
  sameAs: site.social.map((s) => s.href),
  knowsAbout: ["Website development", "Brand identity", "Creative design", "Video editing", "Social media content", "Interactive and 3D websites"],
}

export const viewport: Viewport = { themeColor: "#f3eee3", width: "device-width", initialScale: 1, viewportFit: "cover" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable} ${inter.variable} ${caveat.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${GA_ID}');`}</Script>
          </>
        )}
        <a className="skip" href="#content">Skip to content</a>
        <SmoothScroll>
          <PageTransition />
          <Nav />
          <main id="content">{children}</main>
          <Footer />
          <MuseumLaunch />
        </SmoothScroll>
      </body>
    </html>
  )
}
