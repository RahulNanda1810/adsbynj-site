import type { Metadata, Viewport } from "next"
import { Archivo_Black, Caveat, Instrument_Serif, Inter } from "next/font/google"
import "./globals.css"
import { site } from "@/data/site"
import { Nav } from "@/components/nav"
import { Footer } from "@/components/footer"
import { Cursor } from "@/components/cursor"
import { SmoothScroll } from "@/components/smooth-scroll"
import { PageTransition } from "@/components/page-transition"
import { MuseumLaunch } from "@/components/museum-launch"

const archivo = Archivo_Black({ weight: "400", subsets: ["latin"], variable: "--font-archivo", display: "swap" })
const instrument = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-instrument", display: "swap" })
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })
const caveat = Caveat({ weight: ["600", "700"], subsets: ["latin"], variable: "--font-caveat", display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s — ${site.name}` },
  description: `${site.statement} ${site.support}`,
  openGraph: { title: site.name, description: site.statement, type: "website", images: ["/images/work/sexsea-hero.jpg"] },
}

export const viewport: Viewport = { themeColor: "#f3eee3", width: "device-width", initialScale: 1 }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable} ${inter.variable} ${caveat.variable}`}>
      <body>
        <a className="skip" href="#content">Skip to content</a>
        <SmoothScroll>
          <PageTransition />
          <Nav />
          <main id="content">{children}</main>
          <Footer />
          <MuseumLaunch />
          <Cursor />
        </SmoothScroll>
      </body>
    </html>
  )
}
