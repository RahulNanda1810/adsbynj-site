export const process = [
  { no: "01", name: "Discover", text: "We listen first. Audits, interviews, competitor teardowns and the uncomfortable questions — so the brief is actually the right brief." },
  { no: "02", name: "Strategize", text: "Positioning, audience, message hierarchy and a creative platform. One page everyone can point at when decisions get hard." },
  { no: "03", name: "Create", text: "Concepts, identity, art direction and copy. We show fewer, stronger routes and explain why each one would win." },
  { no: "04", name: "Produce", text: "Shoots, builds, edits, renders. In-house craft plus a tight network of collaborators, delivered in every format you need." },
  { no: "05", name: "Optimize", text: "Launch, measure, iterate. Performance creative gets tested in cycles; websites get refined on real behaviour." },
  { no: "06", name: "Grow", text: "Always-on content, campaigns and new launches. We stay in the room and keep the brand moving." },
]

// Attributed by role only — no names, no company names.
export const testimonials = [
  { quote: "We came with a logo and a vague idea. We left with a brand, a website, a feed that finally looks like us — and a team that still picks up the phone.", name: "Founder, skincare brand", note: "Branding · Website · Instagram" },
  { quote: "Most agencies send a deck. ADSBYNJ sent a direction, three ways to shoot it and a launch calendar. The campaign went live in six weeks.", name: "Marketing lead, technology brand", note: "Launch campaign · Performance creative" },
  { quote: "They handled our Instagram end to end — content, replies, trends, the lot. For the first time our online presence looks as good as the food.", name: "Owner, restaurant group", note: "Rebrand · Instagram handling" },
]

export type Insight = {
  slug: string
  title: string
  category: "Branding" | "Marketing" | "Design" | "Creative Technology" | "Campaign Breakdown"
  date: string
  read: string
  dek: string
  body: string[]
  color: string
}

export const insights: Insight[] = [
  {
    slug: "one-gesture-brands", title: "Every great brand owns one gesture", category: "Branding", date: "2025-10-02", read: "5 min", color: "#e00000",
    dek: "Logos get copied. A repeated visual gesture — a swipe, a stroke, a colour — is much harder to steal.",
    body: [
      "Most identity projects stop at the logo. The brands people actually recognise at a glance, though, are usually built on a gesture: a repeatable move that shows up in packaging, film, social and retail without needing the wordmark at all.",
      "For SEXSEA we chose the swipe of cream across the cheek. For ÉLAN it was backlight through amber. The gesture gives photographers, editors and social teams a rule they can improvise inside of — which is the only kind of consistency that survives contact with a real content calendar.",
      "The test: cover the logo. If the audience still knows who it is, you have a brand. If not, you have a typeface.",
    ],
  },
  {
    slug: "instagram-handling-system", title: "Instagram handling is a system, not a stream of posts", category: "Marketing", date: "2025-09-12", read: "6 min", color: "#d8ff42",
    dek: "How we structure account management so the feed stays on-brand even when the week gets messy.",
    body: [
      "When we take over an account we build four things before we post anything: a grid logic, a highlight architecture, a template kit and a content calendar with named formats. Each format has a job — reach, trust, conversion or community — and a rhythm.",
      "Trend edits and UGC then slot into the system instead of replacing it. The result is a feed that reads like one brand from the first scroll, and reporting that connects posts to outcomes rather than to likes.",
      "The uncomfortable truth: most accounts don't need more content. They need fewer formats, done better, on time.",
    ],
  },
  {
    slug: "asymmetry-is-attention", title: "Asymmetry is attention", category: "Design", date: "2025-08-20", read: "4 min", color: "#bda6f5",
    dek: "Why the editorial layouts that break the grid are usually the ones that get read.",
    body: [
      "Symmetry is calm; calm is ignorable. Editorial design has known this for a century — the oversized initial, the headline that runs into the gutter, the image that doesn't sit where you expect it.",
      "On the web we trade that tension for templates because templates are safe. But safe is also invisible. The move is to keep the structure (a real 12-column grid) and break it on purpose, in one place per screen, so the eye has somewhere to land.",
    ],
  },
  {
    slug: "3d-worlds-that-earn-it", title: "3D on the web, only when it earns it", category: "Creative Technology", date: "2025-07-30", read: "5 min", color: "#f47b51",
    dek: "Our rule for WebGL: it has to do something the photograph can't.",
    body: [
      "We love a 3D world — our own site has a walk-through museum of the work. But the question we ask on every project is simple: what does the third dimension let the audience do that a great still or film doesn't?",
      "For a wearable, that might be turning the product over in your hand. For a fragrance, it might be nothing — and a film is the right answer. Technology serves the idea, never the other way round.",
    ],
  },
  {
    slug: "rooted-breakdown", title: "Campaign breakdown: ROOTED, from kitchen to franchise kit", category: "Campaign Breakdown", date: "2025-06-18", read: "7 min", color: "#f47b51",
    dek: "How one colour band and a lighting rule turned a single restaurant into a system.",
    body: [
      "The brief was small: a logo and some Instagram posts. The opportunity was bigger: a neighbourhood kitchen with real ambition to open more sites. So we designed the smallest possible system that could scale.",
      "One kraft substrate, one orange band, one lighting rule (hard sun, no diffusion). Menus, boxes, cups, signage and the feed all follow it — which means a new location can be branded in a day, not a quarter.",
      "This is a speculative concept project; no performance figures are claimed.",
    ],
  },
  {
    slug: "launch-without-heritage", title: "Launching luxury without heritage", category: "Branding", date: "2025-05-05", read: "5 min", color: "#c98a2e",
    dek: "What a new fragrance house taught us about building mythology from scratch.",
    body: [
      "Luxury categories lean on time: founded in, since, est. A new house has none of it. ÉLAN's answer was to make the product itself the origin story — light in amber, a ritual, a mood — and to execute it with enough restraint that it felt inevitable.",
      "Restraint is the hard part. Every extra element reads as insecurity. One serif, one material, one light.",
    ],
  },
]

export const getInsight = (slug: string) => insights.find((i) => i.slug === slug)

export const careers = [
  { role: "Art Director", type: "Full-time · Chennai / Remote", text: "You can run a shoot, a deck and a feed in the same week, and you have strong opinions about type." },
  { role: "Motion Designer", type: "Full-time · Remote", text: "After Effects, Blender or both. You care about easing curves more than most people care about anything." },
  { role: "Social Media Manager", type: "Full-time · Chennai", text: "You've grown accounts, written calendars, handled DMs and you know what's trending before it is." },
  { role: "Freelance Collaborators", type: "Photographers · Directors · Developers · Writers", text: "We work with a tight network. Send your work; we'll call when the right project shows up." },
]
