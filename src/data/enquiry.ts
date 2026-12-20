import { enquiryServiceOptions, services } from "@/data/services"

// Shared by the contact form, the museum (both client-side) and /api/enquiry (server) so all validate identically.
export const serviceOptions = [...services.map((s) => s.name), "Not sure yet"]
export const budgets = ["Under ₹10,000", "₹10,000–₹25,000", "₹25,000–₹50,000", "₹50,000–₹1,00,000", "₹1,00,000+", "Let's discuss"]
export const timelines = ["ASAP", "Within a month", "1–3 months", "3–6 months", "Flexible"]
export const contactMethods = ["Email", "WhatsApp", "Phone call", "Video call"]
/** Methods that need a phone number to work. */
export const phoneMethods = ["WhatsApp", "Phone call"]

// The museum's enquiry uses its own, more detailed lists.
export const museumServiceOptions = enquiryServiceOptions.map((o) => o.label)
export const museumBudgets = ["Under ₹10,000", "₹10,000 – ₹25,000", "₹25,000 – ₹50,000", "₹50,000 – ₹1,00,000", "₹1,00,000 – ₹3,00,000", "₹3,00,000+", "Let's discuss"]
export const museumTimelines = ["As soon as possible", "Within 2 weeks", "Within a month", "1–3 months", "Flexible", "Just exploring"]

export type EnquirySource = "contact" | "museum"
export const sourceLabels: Record<EnquirySource, string> = { contact: "Website contact form", museum: "Interactive Museum" }

export type Enquiry = {
  name: string
  email: string
  phone: string
  company: string
  services: string[]
  description: string
  referenceUrl: string
  budget: string
  timeline: string
  contactMethod: string
  /** Where the enquiry came from. Defaults to the contact form. */
  source?: EnquirySource
  /** Museum only: brand details detected from the visitor's website, as readable text. */
  brandInfo?: string
}
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>

export const emptyEnquiry: Enquiry = { name: "", email: "", phone: "", company: "", services: [], description: "", referenceUrl: "", budget: "", timeline: "", contactMethod: "Email" }

/** Accepts "example.com" as well as full URLs; returns "" when it can't be read as a web address. */
export function normaliseUrl(raw: string) {
  const v = raw.trim()
  if (!v) return ""
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`)
    return u.hostname.includes(".") ? u.href : ""
  } catch {
    return ""
  }
}

export function validateEnquiry(f: Enquiry): EnquiryErrors {
  const e: EnquiryErrors = {}
  const museum = f.source === "museum"
  const svc = museum ? museumServiceOptions : serviceOptions
  if (f.name.trim().length < 2) e.name = "Please tell us your name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "That email doesn't look right."
  if (museum && f.company.trim().length < 1) e.company = "Add your brand or company name."
  const digits = f.phone.replace(/\D/g, "")
  if (phoneMethods.includes(f.contactMethod) && digits.length < 8) e.phone = `Add a number so we can reach you on ${f.contactMethod === "WhatsApp" ? "WhatsApp" : "the phone"}.`
  else if (f.phone.trim() && (digits.length < 8 || digits.length > 15)) e.phone = "That number doesn't look right."
  if (f.services.length === 0 || f.services.some((s) => !svc.includes(s))) e.services = museum ? "Choose at least one service." : "Pick at least one — or 'Not sure' is fine too."
  if (!museum && f.description.trim().length < 20) e.description = "A couple of sentences helps us reply properly."
  if (f.referenceUrl.trim() && !normaliseUrl(f.referenceUrl)) e.referenceUrl = "That link doesn't look right — try something like example.com."
  // The museum's budget and timeline are optional; the contact form's are required.
  if (museum ? f.budget !== "" && !museumBudgets.includes(f.budget) : !budgets.includes(f.budget)) e.budget = "A range is enough."
  if (museum ? f.timeline !== "" && !museumTimelines.includes(f.timeline) : !timelines.includes(f.timeline)) e.timeline = "Roughly when?"
  if (!contactMethods.includes(f.contactMethod)) e.contactMethod = "How should we get back to you?"
  return e
}
