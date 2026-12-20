// Guest Wall enquiries go through the website's own /api/enquiry endpoint, the same one the contact
// form uses: the enquiry is saved to the sheet, the studio notice is emailed to hello@adsbynj.in and
// the sender gets the usual confirmation. The mailto draft is only a fallback if the request fails.

export const STUDIO_EMAIL = 'hello@adsbynj.in'

export const goals = [
  { label: 'a featured spot in the museum', services: ['Digital Experiences'] },
  { label: 'a custom 3D exhibition', services: ['Digital Experiences'] },
  { label: 'a website or creative campaign', services: ['Website Development', 'Creative Design'] },
]

const URLISH = /(https?:\/\/\S+|\b(?:www\.)?[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}(?:\/\S*)?)/i

/** Turns the Guest Wall form into the payload /api/enquiry expects. */
export function toEnquiry({ brand, name, email, goal, story, source, honeypot = '' }) {
  const g = goals.find((x) => x.label === goal) ?? goals[0]
  const link = (story.match(URLISH) || [''])[0].replace(/[),.]+$/, '')
  const lines = [`Museum Guest Wall enquiry (from: ${source}).`, `Interested in ${g.label}.`]
  if (story.trim()) lines.push('', story.trim())
  return {
    name: name.trim(),
    email: email.trim(),
    phone: '',
    company: brand.trim(),
    services: g.services,
    description: lines.join('\n'),
    referenceUrl: link,
    budget: "Let's discuss",
    timeline: 'Flexible',
    contactMethod: 'Email',
    website: honeypot,
  }
}

/** Client-side checks that mirror the server, so people see problems before sending. */
export function check(e) {
  const errors = {}
  if (e.company.length < 1) errors.brand = 'Add your business name.'
  if (e.name.length < 2) errors.name = 'Please tell us your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)) errors.email = "That email doesn't look right."
  return errors
}

export async function send(enquiry) {
  const res = await fetch('/api/enquiry', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(enquiry) })
  const out = await res.json().catch(() => null)
  if (res.ok && out?.ok) return { ok: true }
  return { ok: false, errors: out?.errors ?? null }
}

/** Fallback: a pre-filled email to the studio. */
export function draft(name, goal, story, source) {
  const subject = 'Museum enquiry — ' + (name.trim() || 'Brand feature')
  const body = ['Hello ADSBYNJ,', '', 'I’m interested in ' + goal + '.', 'Brand: ' + name.trim(), 'What we do / website: ' + story.trim(), 'From: ' + source, '', 'Could you share the next steps, timing and pricing?'].join('\n')
  return 'mailto:' + STUDIO_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body)
}
