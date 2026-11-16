"use client"
import { useState } from "react"
import { services } from "@/data/services"
import { Stroke } from "@/components/stroke"

type Form = { name: string; email: string; company: string; services: string[]; description: string; budget: string; timeline: string }
const budgets = ["Under ₹1L", "₹1L – ₹5L", "₹5L – ₹15L", "₹15L – ₹50L", "₹50L+", "Not sure yet"]
const timelines = ["ASAP", "Within a month", "1–3 months", "3–6 months", "Flexible"]

/**
 * Interactive enquiry. Client-side validation and a confirmation state.
 * PRODUCTION: wire `submit` to a route handler / form service (Resend, Formspree, HubSpot…) — see README.
 */
export function ContactForm() {
  const [f, setF] = useState<Form>({ name: "", email: "", company: "", services: [], description: "", budget: "", timeline: "" })
  const [errs, setErrs] = useState<Partial<Record<keyof Form, string>>>({})
  const [state, setState] = useState<"idle" | "sending" | "done">("idle")
  const set = (k: keyof Form, v: string) => setF((s) => ({ ...s, [k]: v }))
  const toggle = (s: string) => setF((x) => ({ ...x, services: x.services.includes(s) ? x.services.filter((y) => y !== s) : [...x.services, s] }))

  const validate = () => {
    const e: typeof errs = {}
    if (f.name.trim().length < 2) e.name = "Please tell us your name."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "That email doesn't look right."
    if (f.services.length === 0) e.services = "Pick at least one — or 'Not sure' is fine too."
    if (f.description.trim().length < 20) e.description = "A couple of sentences helps us reply properly."
    if (!f.budget) e.budget = "A range is enough."
    if (!f.timeline) e.timeline = "Roughly when?"
    setErrs(e)
    return Object.keys(e).length === 0
  }

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault()
    if (!validate()) return
    setState("sending")
    // Frontend demonstration: replace with fetch("/api/enquiry", { method: "POST", body: JSON.stringify(f) })
    await new Promise((r) => setTimeout(r, 900))
    setState("done")
  }

  if (state === "done") {
    return (
      <div className="dark relative overflow-hidden rounded-[22px] p-10 md:p-16" role="status" aria-live="polite">
        <p className="eyebrow mb-5">Received</p>
        <h2 className="display h-md">Thanks, {f.name.split(" ")[0]}.<br /><em className="serif-i text-red">We&apos;re on it.</em></h2>
        <p className="mt-6 max-w-md opacity-80">We&apos;ll reply to {f.email} within two working days. In the meantime, walk the museum or have a look at the work.</p>
        <div className="mt-8 flex gap-3"><a href="/work" className="btn cream">See the work</a><a href="/museum" className="btn ghost border-cream text-cream">Enter the museum</a></div>
        <Stroke className="absolute -right-8 top-6 h-28 w-64 rotate-12" onScroll={false} />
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
          {[...services.map((s) => s.name), "Not sure yet"].map((s) => <button type="button" key={s} className="chip" aria-pressed={f.services.includes(s)} onClick={() => toggle(s)}>{s}</button>)}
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

      <div className="col-span-12 flex flex-wrap items-center gap-5">
        <button type="submit" className="btn red" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send enquiry"} <span className="arw">↗</span></button>
        <p className="text-xs opacity-60">By sending you agree to our <a className="link-u" href="/privacy">privacy policy</a>. No newsletters, no spam.</p>
      </div>
    </form>
  )
}
