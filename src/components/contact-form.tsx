"use client"
import { useState } from "react"
import { Stroke } from "@/components/stroke"
import { site } from "@/data/site"
import { budgets, serviceOptions, timelines, validateEnquiry, type Enquiry, type EnquiryErrors } from "@/data/enquiry"

type Form = Enquiry

/** Enquiry form. Validates on the client, then posts to /api/enquiry, which stores it in a private Google Sheet. */
export function ContactForm() {
  const [f, setF] = useState<Form>({ name: "", email: "", company: "", services: [], description: "", budget: "", timeline: "" })
  const [errs, setErrs] = useState<EnquiryErrors>({})
  const [state, setState] = useState<"idle" | "sending" | "done">("idle")
  const [failed, setFailed] = useState(false)
  const [honeypot, setHoneypot] = useState("")
  const set = (k: keyof Form, v: string) => setF((s) => ({ ...s, [k]: v }))
  const toggle = (s: string) => setF((x) => ({ ...x, services: x.services.includes(s) ? x.services.filter((y) => y !== s) : [...x.services, s] }))

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    const e = validateEnquiry(f)
    setErrs(e)
    setFailed(false)
    if (Object.keys(e).length) return
    setState("sending")
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, website: honeypot }) })
      const out = (await res.json().catch(() => null)) as { ok?: boolean; errors?: EnquiryErrors } | null
      if (out?.errors) { setErrs(out.errors); setState("idle"); return }
      if (!res.ok || !out?.ok) throw new Error()
      setState("done")
    } catch {
      setFailed(true)
      setState("idle")
    }
  }

  if (state === "done") {
    return (
      <div className="dark relative isolate overflow-hidden rounded-[22px] p-8 md:p-16" role="status" aria-live="polite">
        {/* Signature stroke sits behind the copy as a soft graphic, never on top of the words. */}
        <Stroke className="pointer-events-none absolute -right-10 top-4 -z-10 h-24 w-56 rotate-12 opacity-35 md:-right-8 md:top-6 md:h-28 md:w-64 md:opacity-50" onScroll={false} />
        <p className="eyebrow mb-5">Received</p>
        <h2 className="display h-md">Thanks, {f.name.split(" ")[0]}.<br /><em className="serif-i text-red">We&apos;re on it.</em></h2>
        <p className="mt-6 max-w-md opacity-80">We&apos;ll reply to {f.email} within two working days. In the meantime, walk the museum or have a look at the work.</p>
        <div className="mt-8 flex flex-wrap gap-3"><a href="/work" className="btn cream">See the work</a><a href="/museum" className="btn ghost border-cream text-cream">Enter the museum</a></div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className="grid grid-cols-12 gap-x-6 gap-y-10">
      <div className="field col-span-12 md:col-span-6"><label htmlFor="name">Name</label><input id="name" value={f.name} onChange={(e) => set("name", e.target.value)} placeholder="Your name" autoComplete="name" aria-invalid={!!errs.name} />{errs.name && <span className="err">{errs.name}</span>}</div>
      <div className="field col-span-12 md:col-span-6"><label htmlFor="email">Email</label><input id="email" type="email" value={f.email} onChange={(e) => set("email", e.target.value)} placeholder="you@company.com" autoComplete="email" aria-invalid={!!errs.email} />{errs.email && <span className="err">{errs.email}</span>}</div>
      <div className="field col-span-12 md:col-span-6"><label htmlFor="company">Company / brand</label><input id="company" value={f.company} onChange={(e) => set("company", e.target.value)} placeholder="Optional" autoComplete="organization" /></div>

      <fieldset className="col-span-12">
        <legend className="mb-4 text-[.72rem] font-semibold uppercase tracking-[.14em]">What do you need?</legend>
        <div className="flex flex-wrap gap-2">
          {serviceOptions.map((s) => <button type="button" key={s} className="chip" aria-pressed={f.services.includes(s)} onClick={() => toggle(s)}>{s}</button>)}
        </div>
        {errs.services && <p className="err mt-2 text-sm text-red">{errs.services}</p>}
      </fieldset>

      <div className="field col-span-12"><label htmlFor="desc">Tell us about the project</label><textarea id="desc" rows={4} value={f.description} onChange={(e) => set("description", e.target.value)} placeholder="What are you promoting? Where is it going? What does good look like?" aria-invalid={!!errs.description} />{errs.description && <span className="err">{errs.description}</span>}</div>

      <fieldset className="col-span-12 md:col-span-6">
        <legend className="mb-4 text-[.72rem] font-semibold uppercase tracking-[.14em]">Budget range</legend>
        <div className="flex flex-wrap gap-2">{budgets.map((b) => <button type="button" key={b} className="chip" aria-pressed={f.budget === b} onClick={() => set("budget", b)}>{b}</button>)}</div>
        {errs.budget && <p className="mt-2 text-sm text-red">{errs.budget}</p>}
      </fieldset>
      <fieldset className="col-span-12 md:col-span-6">
        <legend className="mb-4 text-[.72rem] font-semibold uppercase tracking-[.14em]">Timeline</legend>
        <div className="flex flex-wrap gap-2">{timelines.map((t) => <button type="button" key={t} className="chip" aria-pressed={f.timeline === t} onClick={() => set("timeline", t)}>{t}</button>)}</div>
        {errs.timeline && <p className="mt-2 text-sm text-red">{errs.timeline}</p>}
      </fieldset>

      {/* Honeypot — hidden from people and screen readers; bots tend to fill it. */}
      <input type="text" name="website" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 opacity-0" />

      {failed && (
        <p className="col-span-12 rounded-[14px] border border-red px-5 py-4 text-sm" role="alert">
          Sorry — your enquiry didn&apos;t go through. Please try again, or email us directly at <a className="link-u font-semibold" href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}

      <div className="col-span-12 flex flex-wrap items-center gap-5">
        <button type="submit" className="btn red" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send enquiry"} <span className="arw">↗</span></button>
        <p className="text-xs opacity-60">By sending you agree to our <a className="link-u" href="/privacy">privacy policy</a>. No newsletters, no spam.</p>
      </div>
    </form>
  )
}
