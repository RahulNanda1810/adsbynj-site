import Link from "next/link"
import { Stroke } from "@/components/stroke"

export default function NotFound() {
  return (
    <section className="wrap flex min-h-[80svh] flex-col justify-center pt-[var(--nav-h)]">
      <p className="eyebrow mb-5">404</p>
      <h1 className="display h-lg">This page is<br /><em className="serif-i text-red">easy to ignore.</em></h1>
      <Stroke className="mt-4 h-14 w-56" />
      <p className="mt-8 max-w-md">It doesn&apos;t exist, or it moved. Try the work, the services, or just go home.</p>
      <div className="mt-6 flex gap-3"><Link href="/" className="btn">Home</Link><Link href="/work" className="btn ghost">See the work</Link></div>
    </section>
  )
}
