import nodemailer from "nodemailer"
import { site } from "@/data/site"
import { sourceLabels, type Enquiry } from "@/data/enquiry"

/**
 * Sends mail from hello@adsbynj.in through Hostinger SMTP.
 * Needs SMTP_USER and SMTP_PASS in the environment (SMTP_HOST / SMTP_PORT default to Hostinger's).
 * Returns false (and sends nothing) when SMTP isn't configured, so the form still works without it.
 */
function transport() {
  const user = process.env.SMTP_USER, pass = process.env.SMTP_PASS
  if (!user || !pass) return null
  const port = Number(process.env.SMTP_PORT || 465)
  return nodemailer.createTransport({ host: process.env.SMTP_HOST || "smtp.hostinger.com", port, secure: port === 465, auth: { user, pass } })
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!)
const firstName = (name: string) => name.trim().split(/\s+/)[0] || "there"

function summaryRows(e: Enquiry): [string, string][] {
  const museum = e.source === "museum"
  return [
    ...(museum && e.company ? [["Brand", e.company] as [string, string]] : []),
    ...(museum ? [["Website", e.referenceUrl || "No website yet"] as [string, string]] : []),
    ["Services", e.services.join(", ")],
    ["Budget", e.budget || "Not given"],
    ["Timeline", e.timeline || "Not given"],
    ...(museum ? [] : [["Preferred contact", e.contactMethod] as [string, string]]),
    ...(e.phone ? [["Phone", e.phone] as [string, string]] : []),
    ...(!museum && e.company ? [["Company", e.company] as [string, string]] : []),
    ...(!museum && e.referenceUrl ? [["Reference", e.referenceUrl] as [string, string]] : []),
    [museum ? "Vision" : "Project", e.description || "—"],
  ]
}

/** Studio-only details: where the enquiry came from, when, and any detected brand info. */
function internalRows(e: Enquiry): [string, string][] {
  const when = new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" }) + " IST"
  return [
    ["Contact person", e.name],
    ["Email", e.email],
    ["Enquiry source", sourceLabels[e.source ?? "contact"]],
    ["Submitted", when],
    ...(e.brandInfo ? [["Brand details", e.brandInfo] as [string, string]] : []),
  ]
}

function layout(inner: string) {
  return `<!doctype html><html><body style="margin:0;background:#f3eee3;font-family:Helvetica,Arial,sans-serif;color:#171717">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f3eee3;padding:32px 16px"><tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border-radius:14px;overflow:hidden">
<tr><td style="background:#171717;padding:22px 28px;color:#f3eee3;font-weight:900;font-style:italic;font-size:22px;letter-spacing:-0.5px">ADSBYNJ<span style="color:#e00000">.</span></td></tr>
<tr><td style="padding:28px;font-size:15px;line-height:1.6">${inner}</td></tr>
<tr><td style="padding:18px 28px;border-top:1px solid #eee;font-size:12px;color:#777">ADSBYNJ — Independent Creative Agency · <a href="${site.url}" style="color:#777">${site.url.replace("https://", "")}</a> · <a href="mailto:${site.email}" style="color:#777">${site.email}</a></td></tr>
</table></td></tr></table></body></html>`
}

function table(e: Enquiry, rows = summaryRows(e)) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;margin:18px 0;border-collapse:collapse;font-size:14px">${rows
    .map(([k, v]) => `<tr><td style="padding:8px 12px 8px 0;color:#777;vertical-align:top;white-space:nowrap">${k}</td><td style="padding:8px 0;border-bottom:1px solid #f0f0f0;white-space:pre-wrap">${esc(v)}</td></tr>`)
    .join("")}</table>`
}

/** Auto-reply to the person who filled in the form. */
export async function sendAutoReply(e: Enquiry) {
  const t = transport()
  if (!t) return false
  const hi = firstName(e.name)
  const text = [
    `Hi ${hi},`,
    "",
    "Thank you for reaching out to ADSBYNJ — we've received your enquiry and we're excited to learn more.",
    "",
    "Here's what you sent us:",
    ...summaryRows(e).map(([k, v]) => `${k}: ${v}`),
    "",
    `We'll get back to you within two working days by your preferred method (${e.contactMethod}) with a few questions, a point of view and a next step. If anything is urgent, just reply to this email.`,
    "",
    "Talk soon,",
    "Team ADSBYNJ",
    `${site.email} · ${site.url.replace("https://", "")}`,
  ].join("\n")
  const html = layout(`<p style="margin:0 0 14px;font-size:20px;font-weight:700">Hi ${esc(hi)},</p>
<p style="margin:0 0 14px">${e.source === "museum" ? `Thank you for stepping into the ADSBYNJ museum${e.company ? ` and telling us about ${esc(e.company)}` : ""} — your vision is now with our studio.` : "Thank you for reaching out to ADSBYNJ — we've received your enquiry and we're excited to learn more."}</p>
<p style="margin:0">Here's what you sent us:</p>${table(e)}
<p style="margin:0 0 14px">We'll get back to you within <b>two working days</b> by your preferred method (${esc(e.contactMethod)}) with a few questions, a point of view and a next step. If anything is urgent, just reply to this email.</p>
<p style="margin:0">Talk soon,<br/><b>Team ADSBYNJ</b></p>`)
  await t.sendMail({
    from: `"ADSBYNJ" <${process.env.SMTP_USER}>`,
    to: `"${e.name.replace(/"/g, "")}" <${e.email}>`,
    replyTo: site.email,
    subject: `Thanks for reaching out, ${hi} — ADSBYNJ`,
    text,
    html,
  })
  return true
}

/** Internal heads-up to the studio inbox, so new enquiries land in hello@ as well as the sheet. */
export async function sendStudioNotice(e: Enquiry) {
  const t = transport()
  if (!t) return false
  const html = layout(`<p style="margin:0 0 6px;font-size:20px;font-weight:700">New enquiry: ${esc(e.name)}</p>
<p style="margin:0"><a href="mailto:${esc(e.email)}" style="color:#e00000">${esc(e.email)}</a> — reply to this email to answer them directly.</p>${table(e, [...internalRows(e), ...summaryRows(e)])}`)
  await t.sendMail({
    from: `"ADSBYNJ Website" <${process.env.SMTP_USER}>`,
    to: site.email,
    replyTo: `"${e.name.replace(/"/g, "")}" <${e.email}>`,
    subject: e.source === "museum" ? `New museum enquiry — ${e.company} (${e.name})` : `New enquiry — ${e.name}${e.company ? ` (${e.company})` : ""}`,
    text: [`New enquiry from ${e.name} <${e.email}>`, "", ...[...internalRows(e), ...summaryRows(e)].map(([k, v]) => `${k}: ${v}`)].join("\n"),
    html,
  })
  return true
}
