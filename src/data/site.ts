export const site = {
  name: "ADSBYNJ",
  tagline: "Independent Creative & Technology Studio",
  statement: "We make brands impossible to ignore.",
  support: "An independent creative and technology studio building distinctive websites, brand identities and digital experiences for ambitious businesses.",
  email: "hello@adsbynj.in",
  url: "https://www.adsbynj.in",
  city: "Chennai, India",
  /** WhatsApp Business number in international format, digits only (e.g. 919876543210). Button hides when unset. */
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
  /** Calendly / Cal.com / Google booking page for discovery calls. Falls back to email when unset. */
  booking: process.env.NEXT_PUBLIC_BOOKING_URL ?? "",
  social: [
    { label: "Instagram", href: "https://instagram.com/adsbynj" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/adsbynj" },
    { label: "X", href: "https://x.com/adsbynj" },
  ],
  nav: [
    { label: "Work", href: "/work" },
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "Studio", href: "/studio" },
    { label: "Insights", href: "/insights" },
  ],
  ticker: ["Websites", "Branding", "Creatives", "Reels", "Social Media", "Landing Pages", "3D", "AI Integrations"],
} as const
