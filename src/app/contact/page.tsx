import type { Metadata } from "next"
import { ContactForm } from "@/components/contact-form"
import { site } from "@/data/site"
import { Reveal } from "@/components/reveal"
import { Stroke } from "@/components/stroke"
import { QuickContact } from "@/components/quick-contact"

export const metadata: Metadata = {
  title: "Get a quote — start a project",
  description: "Tell ADSBYNJ about your website, branding, video or social media project. Get a reply within two working days, or WhatsApp us and book a discovery call.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <>
      <header className="pt-[calc(var(--nav-h)+3rem)] pb-10 md:pt-[calc(var(--nav-h)+5rem)]">
        <div className="wrap grid grid-cols-12 gap-x-4 gap-y-8">
          <div className="cq col-span-12 lg:col-span-7">
            <p className="eyebrow mb-5">Start a project</p>
            <Reveal kind="lines"><h1 className="display h-fit"><span className="mask"><span>Let&apos;s make</span></span><span className="mask"><span><em className="serif-i text-red">something.</em></span></span></h1></Reveal>
            <Stroke className="mt-4 h-12 w-48" />
          </div>
          <div className="col-span-12 self-end text-sm lg:col-span-4 lg:col-start-9">
            <p className="lede">Tell us what you need. We&apos;ll come back within two working days with questions, a point of view and a next step.</p>
            <QuickContact className="mt-6" />
            <p className="mt-6"><span className="mono opacity-50">Email</span><br /><a className="link-u text-lg font-semibold" href={`mailto:${site.email}`}>{site.email}</a></p>
            <p className="mt-4"><span className="mono opacity-50">Based in</span><br />Chennai, India · working with clients everywhere</p>
            <ul className="mt-4 flex gap-4">{site.social.map((s) => <li key={s.label}><a className="link-u font-medium" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}</ul>
          </div>
        </div>
      </header>
      <section className="wrap pb-28"><ContactForm /></section>
    </>
  )
}
