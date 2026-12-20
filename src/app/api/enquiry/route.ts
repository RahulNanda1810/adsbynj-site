import { NextResponse } from "next/server"
import { normaliseUrl, validateEnquiry, type Enquiry } from "@/data/enquiry"
import { sendAutoReply, sendStudioNotice } from "@/lib/mail"

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max).replace(/\r/g, "") : "")
// Stop a value like "=HYPERLINK(...)" being run as a formula in the sheet.
const cell = (s: string) => (/^[=+\-@]/.test(s) ? `'${s}` : s)

/**
 * Receives contact-form enquiries, appends them to a private Google Sheet via an Apps Script web app
 * (SHEETS_WEBHOOK_URL), then emails the sender a thank-you and the studio a heads-up (SMTP_* vars).
 * None of these secrets ever reach the browser.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>
  try { body = await req.json() } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }) }

  // Honeypot: real visitors never see or fill this field; bots usually do. Pretend success.
  if (typeof body.website === "string" && body.website !== "") return NextResponse.json({ ok: true })

  const enquiry: Enquiry = {
    name: text(body.name, 120),
    email: text(body.email, 200),
    phone: text(body.phone, 40),
    company: text(body.company, 160),
    services: Array.isArray(body.services) ? body.services.filter((s): s is string => typeof s === "string").slice(0, 12) : [],
    description: text(body.description, 5000),
    referenceUrl: text(body.referenceUrl, 500),
    budget: text(body.budget, 40),
    timeline: text(body.timeline, 40),
    contactMethod: text(body.contactMethod, 40),
  }
  const errors = validateEnquiry(enquiry)
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 400 })
  enquiry.referenceUrl = normaliseUrl(enquiry.referenceUrl)

  const url = process.env.SHEETS_WEBHOOK_URL
  if (!url) {
    console.error("[enquiry] SHEETS_WEBHOOK_URL is not set — enquiry not stored")
    return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 })
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...enquiry,
        name: cell(enquiry.name), company: cell(enquiry.company), description: cell(enquiry.description), phone: cell(enquiry.phone),
        page: req.headers.get("referer") ?? "",
      }),
      cache: "no-store",
    })
    const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null
    if (!res.ok || !out?.ok) throw new Error(out?.error ?? `HTTP ${res.status}`)
  } catch (err) {
    console.error("[enquiry] could not write to Google Sheet:", err)
    return NextResponse.json({ ok: false, error: "store-failed" }, { status: 502 })
  }

  // The enquiry is safely stored; email failures are logged but never fail the submission.
  const mail = await Promise.allSettled([sendAutoReply(enquiry), sendStudioNotice(enquiry)])
  mail.forEach((r, i) => { if (r.status === "rejected") console.error(`[enquiry] ${i ? "studio notice" : "auto-reply"} failed:`, r.reason) })

  return NextResponse.json({ ok: true })
}
