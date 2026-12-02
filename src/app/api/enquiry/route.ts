import { NextResponse } from "next/server"
import { validateEnquiry, type Enquiry } from "@/data/enquiry"

// Keep strings bounded, and stop a value like "=HYPERLINK(...)" being run as a formula in the sheet.
const text = (v: unknown, max: number) => {
  const s = typeof v === "string" ? v.trim().slice(0, max) : ""
  return /^[=+\-@]/.test(s) ? `'${s}` : s
}

/**
 * Receives contact-form enquiries and appends them to a private Google Sheet via an Apps Script web app.
 * The web-app URL lives only in the SHEETS_WEBHOOK_URL env var, never in the browser.
 */
export async function POST(req: Request) {
  let body: Record<string, unknown>
  try { body = await req.json() } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }) }

  // Honeypot: real visitors never see or fill this field; bots usually do. Pretend success.
  if (typeof body.website === "string" && body.website !== "") return NextResponse.json({ ok: true })

  const enquiry: Enquiry = {
    name: text(body.name, 120),
    email: text(body.email, 200),
    company: text(body.company, 160),
    services: Array.isArray(body.services) ? body.services.filter((s): s is string => typeof s === "string").slice(0, 12) : [],
    description: text(body.description, 5000),
    budget: text(body.budget, 40),
    timeline: text(body.timeline, 40),
  }
  const errors = validateEnquiry(enquiry)
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 400 })

  const url = process.env.SHEETS_WEBHOOK_URL
  if (!url) {
    console.error("[enquiry] SHEETS_WEBHOOK_URL is not set — enquiry not stored")
    return NextResponse.json({ ok: false, error: "not-configured" }, { status: 503 })
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...enquiry, page: req.headers.get("referer") ?? "" }),
      cache: "no-store",
    })
    const out = (await res.json().catch(() => null)) as { ok?: boolean; error?: string } | null
    if (!res.ok || !out?.ok) throw new Error(out?.error ?? `HTTP ${res.status}`)
  } catch (err) {
    console.error("[enquiry] could not write to Google Sheet:", err)
    return NextResponse.json({ ok: false, error: "store-failed" }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
