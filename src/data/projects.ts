export type Project = {
  slug: string
  name: string
  mark: string // display name with trademark glyph
  industry: string
  industrySlug: string
  services: string[]
  year: string
  tagline: string
  summary: string
  theme: { bg: string; fg: string; accent: string }
  hero: { src: string; w: number; h: number; alt: string }
  secondary: { src: string; w: number; h: number; alt: string }
  product?: { src: string; w: number; h: number; alt: string }
  challenge: string
  strategy: string
  creative: string
  execution: string[]
  applications: string[]
  featured?: boolean
  /** "client" = a real, live engagement. "concept" = speculative Concept Lab work. */
  kind: "client" | "concept"
  /** Client projects only — the live case-study details. */
  live?: {
    url: string
    label: string // e.g. "tryorca.io"
    category: string // shown on cards, e.g. "Creator Economy / Web Development"
    overview: string
    problem: string
    solution: string
    stack: string[]
    desktop: { src: string; w: number; h: number; alt: string }
    mobile: { src: string; w: number; h: number; alt: string }
    /** Optional screen recording (MP4/WebM in /public). Shown above the live preview when present. */
    recording?: string
  }
}

/*
 * Real client work comes first, then the Concept Lab.
 * TODO(before merge): confirm year, scope, stack and the problem/solution copy for TryOrca and CoreFrame.
 */
export const projects: Project[] = [
  {
    slug: "tryorca",
    name: "TryOrca",
    mark: "TryOrca",
    industry: "Creator Economy",
    industrySlug: "technology",
    services: ["Web Development", "UI Design", "Interaction"],
    year: "2026",
    tagline: "Creator growth, made to scroll.",
    summary: "A launch website for Orca, a creator marketing platform for India-tech brands — built to explain a new kind of product fast and feel like the feed it lives in.",
    theme: { bg: "#171717", fg: "#f3eee3", accent: "#8b6cff" },
    hero: { src: "/images/work/tryorca-mockup.jpg", w: 1600, h: 1600, alt: "TryOrca website shown on a desktop browser and a phone" },
    secondary: { src: "/images/work/tryorca-desktop.jpg", w: 1375, h: 868, alt: "TryOrca homepage hero: Creators make brands move" },
    challenge: "Orca needed a website that could explain a new product — creator marketing with live per-creator CAC — to growth teams in seconds, while feeling native to creator culture rather than another grey SaaS dashboard.",
    strategy: "Lead with energy, then with receipts. Big, playful type and a phone-first hero set the tone; proof stats, a five-step explainer and pricing answer the practical questions straight after.",
    creative: "Cream paper, heavy display type, electric purple and lime. Live-campaign cards float around a phone mockup, a ticker carries the platform's four verbs, and embedded reels let visitors swipe real creator content.",
    execution: ["Website design & front-end development", "Responsive layouts for desktop and mobile", "Interactive sections: product tabs, creator carousel, reels, FAQ", "SEO metadata and social sharing previews"],
    applications: ["Marketing website", "Creator sign-up journey", "Pricing", "Social previews"],
    featured: true,
    kind: "client",
    live: {
      url: "https://tryorca.io/",
      label: "tryorca.io",
      category: "Creator Economy / Web Development",
      overview: "Orca matches AI, SaaS, dev-tool and startup brands with verified creators, then tracks every signup back to the creator who drove it. We built the marketing website that introduces the platform to brands and creators.",
      problem: "Creator marketing is usually sold with follower counts and vague promises. Orca's audience — growth and marketing teams at India-tech companies — wanted proof, clear pricing and a simple explanation of how the platform works, without losing the cultural energy that makes creator content work.",
      solution: "A single, scroll-driven homepage that moves from attitude to evidence: a bold hero, proof stats, a plain-language explainer, an interactive product walkthrough, a creator network carousel, real reels, campaign results, pricing and an FAQ — with clear calls to action for both brands and creators throughout.",
      stack: ["Next.js", "React"], // TODO: confirm and add the rest of the stack
      desktop: { src: "/images/work/tryorca-desktop.jpg", w: 1375, h: 868, alt: "TryOrca homepage on desktop" },
      mobile: { src: "/images/work/tryorca-mobile.jpg", w: 492, h: 992, alt: "TryOrca homepage on mobile" },
    },
  },
  {
    slug: "coreframe",
    name: "CoreFrame Technologies",
    mark: "CoreFrame",
    industry: "Technology",
    industrySlug: "technology",
    services: ["Web Development", "UI Design", "Content Structure"],
    year: "2026",
    tagline: "Enterprise AI, explained clearly.",
    summary: "A corporate website for CoreFrame Technologies, a Chennai-based AI products and enterprise engineering company — calm, credible and structured for serious buyers.",
    theme: { bg: "#0f1b33", fg: "#f3eee3", accent: "#4d7cff" },
    hero: { src: "/images/work/coreframe-mockup.jpg", w: 1600, h: 1600, alt: "CoreFrame Technologies website shown on a desktop browser and a phone" },
    secondary: { src: "/images/work/coreframe-desktop.jpg", w: 1375, h: 868, alt: "CoreFrame homepage hero: AI products built for real-world operations" },
    challenge: "CoreFrame sells private AI and enterprise engineering to organisations that care about security and governance. The site had to earn trust quickly and organise a broad offer — products, services, capabilities, industries and open-source work — without overwhelming visitors.",
    strategy: "Clarity over hype. A numbered, editorial structure walks buyers from what CoreFrame builds to how it works, who it has worked with, and how it handles security — with a direct route to start a conversation at every step.",
    creative: "Light, architectural imagery, a restrained navy palette and monospaced labels give the site the feel of precise engineering. Every section is numbered so a long page still reads as one clear argument.",
    execution: ["Website design & development", "Information architecture across products, services, industries and labs", "Responsive layouts and a WhatsApp enquiry shortcut", "SEO metadata, social previews and performance tuning"],
    applications: ["Corporate website", "Service & industry pages", "Enquiry flow", "Regional site link (UAE & GCC)"],
    featured: true,
    kind: "client",
    live: {
      url: "https://coreframetech.in/",
      label: "coreframetech.in",
      category: "Technology / Web Development",
      overview: "CoreFrame Technologies develops AI products and engineers secure enterprise systems that connect workflows, business data and existing infrastructure. We built the website that presents its products, services and approach to enterprise buyers in India and abroad.",
      problem: "Enterprise AI buyers are cautious. CoreFrame needed a site that explained a wide, technical offer — private AI, agents, governance, managed operations, open-source tooling — in plain language, and made it easy for decision-makers to take the next step.",
      solution: "A structured, multi-page site with a numbered homepage narrative, dedicated pages for products, services, capabilities and industries, a clear security and responsible-AI story, and enquiry routes (including WhatsApp) placed where buyers are ready to act.",
      stack: ["Next.js", "React"], // TODO: confirm and add the rest of the stack
      desktop: { src: "/images/work/coreframe-desktop.jpg", w: 1375, h: 868, alt: "CoreFrame Technologies homepage on desktop" },
      mobile: { src: "/images/work/coreframe-mobile.jpg", w: 492, h: 992, alt: "CoreFrame Technologies homepage on mobile" },
    },
  },
  {
    slug: "sexsea",
    name: "SEXSEA",
    mark: "SEXSEA",
    industry: "Beauty & Skincare",
    industrySlug: "beauty",
    services: ["Brand Identity", "Campaign", "Content", "Digital"],
    year: "2025",
    tagline: "Skin that feels like you.",
    summary: "A luxury skincare launch built around confidence instead of correction — one hero cream, one bold red world.",
    theme: { bg: "#e00000", fg: "#f3eee3", accent: "#f5c6cb" },
    hero: { src: "/images/work/sexsea-hero.jpg", w: 1824, h: 2272, alt: "Model with a stroke of SEXSEA cream across the cheek against a red backdrop" },
    secondary: { src: "/images/work/sexsea-texture.jpg", w: 2048, h: 1365, alt: "Macro swirl of SEXSEA cream on a pink surface" },
    product: { src: "/images/work/sexsea-jar.jpg", w: 2048, h: 2048, alt: "SEXSEA blush-pink cream jar surrounded by cream texture" },
    challenge: "Launch a premium skincare line into a category drowning in clinical white and whispered claims — and make it feel desirable, not prescriptive.",
    strategy: "Position SEXSEA as skincare for people who already like themselves. Lead with sensation and attitude; let the formulation story follow.",
    creative: "A single, unapologetic signal-red world. Skin photographed wet and warm. One gesture — the swipe of cream — repeated across every touchpoint as the brand's visual signature.",
    execution: ["Identity system & packaging", "Launch campaign stills and 15s films", "Social-first content system (grids, reels, stories)", "E-commerce landing experience"],
    applications: ["Packaging", "Out-of-home", "Instagram & TikTok", "Retail counter", "E-commerce"],
    featured: true,
    kind: "concept",
  },
  {
    slug: "veran",
    name: "VÉRAN",
    mark: "VÉRAN™",
    industry: "Fashion & Apparel",
    industrySlug: "fashion",
    services: ["Campaign", "Content", "Web"],
    year: "2025",
    tagline: "Wear the weather.",
    summary: "A streetwear drop campaign shot between hard sun and deep red shadow — built for the feed first, the billboard second.",
    theme: { bg: "#171717", fg: "#f3eee3", accent: "#e00000" },
    hero: { src: "/images/work/veran-hero.jpg", w: 1824, h: 2272, alt: "Model in a glossy red VÉRAN jacket and sunglasses against a dark red wall" },
    secondary: { src: "/images/work/veran-2.jpg", w: 2048, h: 1365, alt: "Model in a deep red satin shirt in hard sunlight against concrete" },
    challenge: "Give a young streetwear label a drop campaign that felt bigger than its budget, and a site that could sell out a collection in a weekend.",
    strategy: "Build one visual language that works vertically on a phone and horizontally on a wall: tight crops, hard light, a single colour story per drop.",
    creative: "Red on red on black. Shot in two lighting worlds — studio shadow and midday concrete — so every drop had a day side and a night side.",
    execution: ["Campaign art direction & photography", "Short-form film edits for Reels and TikTok", "Lookbook microsite with drop countdown", "Paid social creative kit"],
    applications: ["Lookbook", "Reels & TikTok", "Billboards", "Web drop page", "Email"],
    featured: true,
    kind: "concept",
  },
  {
    slug: "elan",
    name: "ÉLAN",
    mark: "ÉLAN®",
    industry: "Fragrance & Luxury",
    industrySlug: "fragrance",
    services: ["Branding", "Campaign", "3D & Film"],
    year: "2024",
    tagline: "Light, bottled.",
    summary: "A fragrance launch told entirely through light — amber glass, black stone and slow-motion liquid, from film to flagship.",
    theme: { bg: "#120d08", fg: "#f3eee3", accent: "#c98a2e" },
    hero: { src: "/images/work/elan-hero.jpg", w: 1824, h: 2272, alt: "ÉLAN amber perfume bottle backlit on dark stone" },
    secondary: { src: "/images/work/elan-splash.jpg", w: 2048, h: 1365, alt: "Amber liquid splashing in golden light" },
    challenge: "Introduce a new fragrance house with no heritage to borrow from, in a category where heritage is the whole pitch.",
    strategy: "Make the product the heritage. Build a mythology around light itself: how it moves through amber, how it lands on skin.",
    creative: "Cinematic stills and a 45-second launch film shot almost entirely in silhouette and backlight. Typography kept to a single refined serif.",
    execution: ["Brand identity and naming system", "Launch film and cinemagraph suite", "3D bottle renders for retail and web", "Flagship window and counter design"],
    applications: ["Launch film", "Retail windows", "Print & editorial", "Website", "Airport media"],
    kind: "concept",
  },
  {
    slug: "nova",
    name: "NOVA",
    mark: "NOVA®",
    industry: "Technology & Wearables",
    industrySlug: "technology",
    services: ["Launch Campaign", "Content", "Ads", "Digital"],
    year: "2025",
    tagline: "Time, softened.",
    summary: "A wearable launch that swapped tech-blue for lilac — product renders, lifestyle film and a performance ad system in one coherent universe.",
    theme: { bg: "#bda6f5", fg: "#171717", accent: "#171717" },
    hero: { src: "/images/work/nova-hero.jpg", w: 1824, h: 2272, alt: "NOVA matte black smartwatch floating on a lilac gradient" },
    secondary: { src: "/images/work/nova-wrist.jpg", w: 2048, h: 1365, alt: "NOVA watch on a wrist with a lilac knit sleeve" },
    challenge: "Launch a smartwatch against giants without competing on specs or on their colour palette.",
    strategy: "Own softness. Sell the watch as a calm object in a loud category — through colour, pace and tone of voice.",
    creative: "Lilac gradients, floating product, slow camera moves. Copy that talks about mornings, not milliseconds.",
    execution: ["Launch campaign concept and key visuals", "3D product renders and motion", "Lifestyle content shoot", "Meta & Google performance creative system"],
    applications: ["Product film", "Paid social", "Landing page", "Retail displays", "Unboxing"],
    kind: "concept",
  },
  {
    slug: "rooted",
    name: "ROOTED",
    mark: "ROOTED®",
    industry: "Food & Beverage",
    industrySlug: "food",
    services: ["Branding", "Packaging", "Campaign", "Social"],
    year: "2024",
    tagline: "Honest food, loud flavour.",
    summary: "A restaurant brand from logo to lunchbox — warm orange packaging, hard-sun food photography and a social system that makes people hungry on sight.",
    theme: { bg: "#f47b51", fg: "#171717", accent: "#171717" },
    hero: { src: "/images/work/rooted-hero.jpg", w: 2048, h: 2048, alt: "ROOTED gourmet burger on a cream plate against an orange backdrop" },
    secondary: { src: "/images/work/rooted-pack.jpg", w: 2048, h: 1365, alt: "ROOTED kraft takeaway packaging with orange bands on a linen table" },
    challenge: "Turn a single neighbourhood kitchen into a brand that could franchise — without losing the feeling that someone's actually cooking.",
    strategy: "Lead with appetite. Every asset had one job: make the food look as good as it tastes, then get out of the way.",
    creative: "Orange and cream, hard sunlight, nothing styled too perfectly. Kraft packaging with a single colour band so the system scales to any menu item.",
    execution: ["Identity and packaging system", "Menu and in-store design", "Campaign photography", "Instagram handling and content calendar"],
    applications: ["Packaging", "Menus & signage", "Instagram", "Delivery apps", "Uniforms"],
    kind: "concept",
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const clientProjects = projects.filter((p) => p.kind === "client")
export const conceptProjects = projects.filter((p) => p.kind === "concept")
export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
export const workCategories = ["All", "Web", "Branding", "Campaign", "Content", "Film", "3D", "Social"] as const

// Each filter maps to the stems it should catch inside a project's service list.
const filterStems: Record<string, string[]> = {
  Branding: ["brand", "identity", "packaging"],
  Campaign: ["campaign", "ads", "launch"],
  Content: ["content", "social"],
  Web: ["digital", "web"],
  Film: ["film", "content"],
  "3D": ["3d"],
  Social: ["social", "content"],
}
export const projectMatchesFilter = (p: Project, f: string) => {
  if (f === "All") return true
  const stems = filterStems[f] ?? [f.toLowerCase()]
  return p.services.some((s) => stems.some((k) => s.toLowerCase().includes(k)))
}
