export type Service = {
  slug: string
  no: string
  name: string
  short: string
  color: string
  fg: string
  glyph: "asterisk" | "layers" | "play" | "window" | "clap" | "trend" | "quote" | "spark" | "cart"
  intro: string
  items: string[]
  outcomes: string[]
  related: string[] // project slugs
}

export const services: Service[] = [
  {
    slug: "website-development", no: "01", name: "Website Development", short: "Business websites, landing pages and web applications.",
    color: "#f47b51", fg: "#171717", glyph: "window",
    intro: "We design and build websites that explain what you do, load fast and turn visitors into enquiries — from a first business website to a landing page for a launch or a custom web app.",
    items: ["Business & company websites", "Landing pages for launches and campaigns", "Web applications & dashboards", "Website redesigns", "UI/UX design", "CMS setup so you can edit content", "SEO basics, analytics & launch support"],
    outcomes: ["A site that explains you in seconds", "Fast, responsive and easy to update", "Clear routes from visitor to enquiry"],
    related: ["tryorca", "coreframe"],
  },
  {
    slug: "brand-identity", no: "02", name: "Brand Identity", short: "Logos, typography, colour systems and brand guidelines.",
    color: "#d8ff42", fg: "#171717", glyph: "asterisk",
    intro: "Before anything looks like anything, it has to mean something. We define how your brand should feel, then build the logo, type, colour and rules that carry it everywhere.",
    items: ["Logo & wordmark design", "Typography systems", "Colour palettes", "Brand guidelines", "Rebrands & refreshes", "Stationery & business cards", "Social profile & template kits"],
    outcomes: ["An identity people recognise", "A system that works from icon to signage", "Guidelines your team can actually follow"],
    related: ["sexsea", "elan", "rooted"],
  },
  {
    slug: "creative-design", no: "03", name: "Creative Design", short: "Advertising creatives, posters, brochures and pitch decks.",
    color: "#e9e1d2", fg: "#171717", glyph: "layers",
    intro: "The craft layer. Ad creatives, posters, brochures, decks and everyday graphics — everything a brand needs to show up looking like itself.",
    items: ["Advertising creatives for social & print", "Posters & flyers", "Brochures & catalogues", "Pitch decks & presentations", "Menus, signage & event graphics", "Carousels, banners & thumbnails", "Packaging graphics"],
    outcomes: ["A consistent look across channels", "Files ready to publish or print", "Templates your team can reuse"],
    related: ["veran", "rooted"],
  },
  {
    slug: "video-editing-motion", no: "04", name: "Video Editing & Motion", short: "Reels, promotional edits and motion graphics.",
    color: "#171717", fg: "#f3eee3", glyph: "play",
    intro: "We turn your footage into edits people watch to the end — reels, promos and motion graphics, cut and sized for every platform.",
    items: ["Instagram Reels & short-form edits", "Promotional & launch videos", "Motion graphics & animated logos", "Product & explainer animations", "Subtitles, captions & sound design", "Platform-specific cut-downs"],
    outcomes: ["Edits that hold attention", "Every format, ready to post", "A consistent motion style for your brand"],
    related: ["veran", "nova"],
  },
  {
    slug: "social-media", no: "05", name: "Social Media", short: "Content creation, calendars and profile optimisation.",
    color: "#e00000", fg: "#f3eee3", glyph: "quote",
    intro: "We plan and create social content that looks like one brand — profile set-up, grids, templates and a calendar that keeps you posting without the chaos.",
    items: ["Content creation: posts, carousels & reels", "Monthly content calendars", "Profile & bio optimisation", "Grid, highlight & template design", "Caption writing & hashtag research", "Monthly reporting"],
    outcomes: ["A feed that looks like one brand", "Consistent posting, planned ahead", "Growth you can measure"],
    related: ["rooted", "sexsea"],
  },
  {
    slug: "digital-experiences", no: "06", name: "Digital Experiences", short: "Interactive websites, 3D experiences and AI integrations.",
    color: "#bda6f5", fg: "#171717", glyph: "spark",
    intro: "When a normal page isn't enough. Interactive websites, WebGL and 3D worlds like our own museum, and AI features built into the tools your customers use.",
    items: ["Interactive & animated websites", "3D & WebGL experiences", "Virtual showrooms", "AI chat & assistant integrations", "Product configurators", "Prototypes for new ideas"],
    outcomes: ["Experiences people remember and share", "Technology that serves the idea", "A working prototype before big bets"],
    related: ["tryorca", "nova"],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)

/**
 * Finer-grained options for enquiry forms (the museum's "Services required" list). Each maps to one of the
 * services above, which stay the source of truth: an option whose parent service is removed disappears.
 */
export const enquiryServiceOptions = ([
  { label: "Website Design & Development", service: "website-development" },
  { label: "Landing Page Development", service: "website-development" },
  { label: "E-commerce Development", service: "website-development" },
  { label: "UI/UX Design", service: "website-development" },
  { label: "Brand Identity & Strategy", service: "brand-identity" },
  { label: "Graphic Design", service: "creative-design" },
  { label: "Social Media Management", service: "social-media" },
  { label: "Creative Campaigns", service: "creative-design" },
  { label: "Advertising Creatives", service: "creative-design" },
  { label: "Video Editing & Motion Graphics", service: "video-editing-motion" },
  { label: "3D & Interactive Experiences", service: "digital-experiences" },
  { label: "AI Automation & Integration", service: "digital-experiences" },
  { label: "Complete Brand Transformation", service: "brand-identity" },
  { label: "Not sure yet — Let's discuss", service: null },
] as { label: string; service: string | null }[]).filter((o) => o.service === null || services.some((s) => s.slug === o.service))
