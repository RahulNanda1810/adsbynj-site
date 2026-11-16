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
    slug: "brand-strategy", no: "01", name: "Brand & Strategy", short: "Positioning, identity systems and the thinking underneath.",
    color: "#d8ff42", fg: "#171717", glyph: "asterisk",
    intro: "Before anything looks like anything, it has to mean something. We define what a brand stands for, who it's for and why it should win — then build the identity that carries it.",
    items: ["Brand strategy & positioning", "Naming & verbal identity", "Logo & visual identity systems", "Brand guidelines & toolkits", "Rebrands & refreshes", "Packaging & print systems", "Brand architecture"],
    outcomes: ["A clear, ownable position", "An identity system that scales from icon to billboard", "Guidelines teams actually use"],
    related: ["sexsea", "elan", "rooted"],
  },
  {
    slug: "creative-design", no: "02", name: "Creative & Design", short: "Art direction, graphic design and creatives for every channel.",
    color: "#e9e1d2", fg: "#171717", glyph: "layers",
    intro: "The craft layer. Posts, decks, key visuals, carousels, print — everything a brand needs to show up looking like itself, every single day.",
    items: ["Art direction & key visuals", "Post & ad creatives", "Carousels, infographics & templates", "Pitch decks & presentations", "Static + motion graphics", "Thumbnails, banners & stories", "Menus, business cards, signage & merch"],
    outcomes: ["A consistent visual voice across channels", "Creative that's ready to publish", "Templates your team can run with"],
    related: ["veran", "rooted"],
  },
  {
    slug: "advertising-campaigns", no: "03", name: "Advertising & Campaigns", short: "Big ideas, launch campaigns and the films that carry them.",
    color: "#bda6f5", fg: "#171717", glyph: "play",
    intro: "Campaigns that people remember and repeat. From a single-minded idea to the key visual, the film, the OOH and the social cutdowns.",
    items: ["Campaign concepts & platforms", "Launch campaigns", "Key visuals & copywriting", "TV, online video & cinema", "Out-of-home & print", "Influencer & collab direction", "Integrated 360° rollouts"],
    outcomes: ["One idea that works everywhere", "Assets cut for every format", "A launch people talk about"],
    related: ["sexsea", "veran", "nova"],
  },
  {
    slug: "digital-web", no: "04", name: "Digital & Web", short: "Complete websites, landing pages, e-commerce and interactive.",
    color: "#f47b51", fg: "#171717", glyph: "window",
    intro: "We design and build the complete website — strategy, UX, design, development, launch and upkeep — plus the landing pages and digital experiences around it.",
    items: ["Complete website design & build", "Landing pages & microsites", "E-commerce & product pages", "UI/UX & design systems", "Web apps & interactive experiences", "3D & WebGL experiences", "Hosting, upkeep & updates"],
    outcomes: ["A site that converts and loads fast", "Design that matches the brand, not a template", "Ongoing support after launch"],
    related: ["veran", "nova", "sexsea"],
  },
  {
    slug: "film-motion-production", no: "05", name: "Film, Motion & Production", short: "Shoots, films, reels, 3D and post.",
    color: "#171717", fg: "#f3eee3", glyph: "clap",
    intro: "Photography, video, motion design and 3D — produced in-house and with our collaborators, from the treatment to the final grade.",
    items: ["Photography & art direction", "Brand films & commercials", "Reels & short-form editing", "Product & lifestyle shoots", "3D renders & animation", "Scriptwriting, voiceover & sound", "Editing & post-production"],
    outcomes: ["Original footage, not stock", "Edits optimised per platform", "A library you can keep cutting from"],
    related: ["elan", "nova", "veran"],
  },
  {
    slug: "marketing-growth", no: "06", name: "Marketing & Growth", short: "Performance creative, paid media and analytics.",
    color: "#f3eee3", fg: "#171717", glyph: "trend",
    intro: "Creative built to perform, and the media strategy to put it in front of the right people. We iterate on what works and kill what doesn't.",
    items: ["Meta & Google ad creatives", "Performance creative systems", "Paid media strategy", "Conversion & landing page optimisation", "Email & newsletter design", "Hashtag, SEO & profile optimisation", "Growth reporting & analytics"],
    outcomes: ["Lower cost per result", "A testing rhythm that compounds", "Clear numbers every month"],
    related: ["nova", "sexsea"],
  },
  {
    slug: "content-culture", no: "07", name: "Content & Culture", short: "Instagram handling, social media branding and always-on content.",
    color: "#e00000", fg: "#f3eee3", glyph: "quote",
    intro: "We run social end to end. Instagram handling, full account management, social media branding — grids, highlights, templates — and the content calendar that keeps it alive.",
    items: ["Instagram handling — end to end", "Full social account management", "Social media branding: grids, highlights, templates", "Content calendars & strategy", "Reels, trend edits & UGC direction", "Community management & DMs", "Growth, analytics & reporting"],
    outcomes: ["A feed that looks like one brand", "Consistent posting without the chaos", "Audience growth you can measure"],
    related: ["rooted", "sexsea", "veran"],
  },
  {
    slug: "experience-innovation", no: "08", name: "Experience & Innovation", short: "Events, spaces, AI and interactive brand experiences.",
    color: "#f5c6cb", fg: "#171717", glyph: "spark",
    intro: "Where brands become places and tools. Event branding, retail environments, interactive installations and AI-powered experiences that feel like the brand, not a gimmick.",
    items: ["Event & experiential branding", "Retail & spatial design", "Interactive installations", "AI-powered brand experiences", "AR filters & effects", "Prototyping & creative technology", "Virtual showrooms & 3D worlds"],
    outcomes: ["Experiences people photograph", "Technology that serves the idea", "Prototypes before big bets"],
    related: ["nova", "elan"],
  },
  {
    slug: "commerce-business-design", no: "09", name: "Commerce & Business Design", short: "Launch strategy, go-to-market and brand-led product design.",
    color: "#c98a2e", fg: "#171717", glyph: "cart",
    intro: "For founders and teams launching something new: we shape the offer, the launch and the customer journey so the brand has a business underneath it.",
    items: ["Go-to-market & launch planning", "Offer & pricing design", "Customer journey mapping", "E-commerce strategy", "Menu, product & service design", "Pitch & investor materials", "Franchise & scale-up toolkits"],
    outcomes: ["A launch plan with dates", "A journey that converts", "Materials that raise money and open doors"],
    related: ["rooted", "nova"],
  },
]

export const getService = (slug: string) => services.find((s) => s.slug === slug)
