import { createHash } from "node:crypto"
import { NextResponse } from "next/server"
import { normaliseUrl, sourceLabels, validateEnquiry, type Enquiry, type EnquirySource } from "@/data/enquiry"
import { sendAutoReply, sendStudioNotice } from "@/lib/mail"
import { clientIp, rateLimit } from "@/lib/rate-limit"
import { clean, normaliseColor } from "@/lib/brand-extract"

const text = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max).replace(/\r/g, "") : "")
// Stop a value like "=HYPERLINK(...)" being run as a formula in the sheet.
const cell = (s: string) => (/^[=+\-@]/.test(s) ? `'${s}` : s)

/**
 * Receives contact-form enquiries, appends them to a private Google Sheet via an Apps Script web app
 * (SHEETS_WEBHOOK_URL), then emails the sender a thank-you and the studio a heads-up (SMTP_* vars).
 * None of these secrets ever reach the browser.
 */
// Recently accepted enquiries (per server instance), so a double-click or retry doesn't send twice.
const recent = new Map<string, number>()
const DEDUPE_MS = 10 * 60_000

/** Museum enquiries can include what was detected from the visitor's website; keep it short and plain. */
function brandSummary(b: unknown, entry: unknown): string {
  if (!b || typeof b !== "object") return ""
  const o = b as Record<string, unknown>
  const colors = Array.isArray(o.colors) ? o.colors.map((c) => (typeof c === "string" ? normaliseColor(c) : "")).filter(Boolean).slice(0, 5) : []
  const socials = Array.isArray(o.socials) ? o.socials.map((x) => (typeof x === "string" ? normaliseUrl(x) : "")).filter(Boolean).slice(0, 6) : []
  const logo = o.logo === "website" ? "Found on their website" : o.logo === "uploaded" ? "Uploaded by the visitor (not stored)" : "None provided"
  const lines = [
    o.title ? `Website title: ${clean(o.title, 160)}` : "",
    o.description ? `Brand line: ${clean(o.description, 320)}` : "",
    colors.length ? `Colours: ${colors.join(", ")}` : "",
    socials.length ? `Social: ${socials.join(" · ")}` : "",
    `Logo: ${logo}`,
    entry ? `Opened from: ${clean(entry, 40)}` : "",
  ]
  return lines.filter(Boolean).join("\n")
}

export async function POST(req: Request) {
  const limit = rateLimit("enquiry:" + clientIp(req), 6, 10 * 60_000)
  if (!limit.ok) return NextResponse.json({ ok: false, error: "rate-limited" }, { status: 429, headers: { "retry-after": String(limit.retryAfter) } })

  let body: Record<string, unknown>
  try { body = await req.json() } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }) }

  // Honeypot: real visitors never see or fill this field; bots usually do. Pretend success.
  if (typeof body.website === "string" && body.website !== "") return NextResponse.json({ ok: true })
  // Timing trap: forms that report being filled in under two seconds are bots.
  if (typeof body.startedAt === "number" && Date.now() - body.startedAt < 2000) return NextResponse.json({ ok: true })

  const source: EnquirySource = body.source === "museum" ? "museum" : "contact"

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
    contactMethod: text(body.contactMethod, 40) || (source === "museum" ? "Email" : ""),
    source,
    brandInfo: source === "museum" ? brandSummary(body.brand, body.entry) : "",
  }
  const errors = validateEnquiry(enquiry)
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 400 })
  enquiry.referenceUrl = normaliseUrl(enquiry.referenceUrl)

  const key = createHash("sha256").update([enquiry.email.toLowerCase(), enquiry.company, enquiry.description, enquiry.services.join(","), source].join("|")).digest("hex")
  const now = Date.now()
  for (const [k, t] of recent) if (now - t > DEDUPE_MS) recent.delete(k)
  if (recent.has(key)) return NextResponse.json({ ok: true, duplicate: true })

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
        source: sourceLabels[source],
        brandInfo: cell(enquiry.brandInfo ?? ""),
      }),
      cache: "no-store",
    })
    const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null
    if (!res.ok || !out?.ok) throw new Error(out?.error ?? `HTTP ${res.status}`)
  } catch (err) {
    console.error("[enquiry] could not write to Google Sheet:", err)
    return NextResponse.json({ ok: false, error: "store-failed" }, { status: 502 })
  }

  recent.set(key, now)

  // The enquiry is safely stored; email failures are logged but never fail the submission.
  const mail = await Promise.allSettled([sendAutoReply(enquiry), sendStudioNotice(enquiry)])
  mail.forEach((r, i) => { if (r.status === "rejected") console.error(`[enquiry] ${i ? "studio notice" : "auto-reply"} failed:`, r.reason) })

  return NextResponse.json({ ok: true })
}
