import { services } from "@/data/services"

// Shared by the contact form (client) and /api/enquiry (server) so both validate identically.
export const serviceOptions = [...services.map((s) => s.name), "Not sure yet"]
export const budgets = ["Under ₹1L", "₹1L – ₹5L", "₹5L – ₹15L", "₹15L – ₹50L", "₹50L+", "Not sure yet"]
export const timelines = ["ASAP", "Within a month", "1–3 months", "3–6 months", "Flexible"]

export type Enquiry = { name: string; email: string; company: string; services: string[]; description: string; budget: string; timeline: string }
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>

export function validateEnquiry(f: Enquiry): EnquiryErrors {
  const e: EnquiryErrors = {}
  if (f.name.trim().length < 2) e.name = "Please tell us your name."
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = "That email doesn't look right."
  if (f.services.length === 0 || f.services.some((s) => !serviceOptions.includes(s))) e.services = "Pick at least one — or 'Not sure' is fine too."
  if (f.description.trim().length < 20) e.description = "A couple of sentences helps us reply properly."
  if (!budgets.includes(f.budget)) e.budget = "A range is enough."
  if (!timelines.includes(f.timeline)) e.timeline = "Roughly when?"
  return e
}
