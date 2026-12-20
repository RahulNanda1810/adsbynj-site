/**
 * Focused landing pages for outreach and search. Each one gets its own route under src/app/<slug>/page.tsx,
 * which only passes its slug to <LandingPage />. Copy lives here so it's easy to edit in one place.
 */
export type Landing = {
  slug: string
  label: string // short name for footer and sitemap
  eyebrow: string
  title: [string, string, string] // two plain lines, then the italic red word
  metaTitle: string
  metaDescription: string
  lede: string
  pains: { title: string; text: string }[]
  includes: string[]
  service: string // related service slug
  work: string[] // project slugs to show
  faqs: { q: string; a: string }[]
  color: string
  fg: string
}

export const landings: Landing[] = [
  {
    slug: "web-development",
    label: "Web development",
    eyebrow: "Website development · Chennai",
    title: ["Websites that", "win you", "work."],
    metaTitle: "Website Development Company in Chennai",
    metaDescription: "Custom business websites, landing pages and web apps designed and built by ADSBYNJ in Chennai. Fast, responsive and built to turn visitors into enquiries.",
    lede: "Custom business websites, landing pages and web applications — designed and developed by one studio, built to load fast and turn visitors into enquiries.",
    pains: [
      { title: "Template sameness", text: "Your site looks like every other business in your category, so visitors can't tell why you're different." },
      { title: "No enquiries", text: "People visit, scroll and leave. There's no clear route from interest to a conversation." },
      { title: "Hard to update", text: "Every small change means chasing a developer or breaking the layout." },
    ],
    includes: ["Strategy & page structure", "Custom UI design for desktop and mobile", "Front-end and back-end development", "Content management so you can edit pages", "Contact forms, WhatsApp and booking links", "SEO basics, analytics and speed optimisation", "Launch support and handover"],
    service: "website-development",
    work: ["tryorca", "coreframe"],
    faqs: [
      { q: "How long does a website take?", a: "A focused business website usually takes two to six weeks, depending on the number of pages, content readiness and features. We agree a timeline before we start." },
      { q: "How much does a website cost?", a: "It depends on scope. Landing pages start smaller; multi-page sites and web apps cost more. Share your project and budget range and we'll recommend what fits." },
      { q: "Can I update the site myself?", a: "Yes. Where it makes sense we set up a content management system and show you how to edit text, images and pages." },
      { q: "Do you handle hosting and domains?", a: "We can set up hosting, connect your domain and handle launch, or work with the provider you already use." },
    ],
    color: "#f47b51", fg: "#171717",
  },
  {
    slug: "branding",
    label: "Branding",
    eyebrow: "Brand identity",
    title: ["A brand people", "actually", "remember."],
    metaTitle: "Brand Identity & Logo Design Studio",
    metaDescription: "Logo design, typography, colour systems and brand guidelines from ADSBYNJ. Distinctive brand identities for startups and growing businesses.",
    lede: "Logos, typography, colour systems and brand guidelines — a complete identity that makes your business recognisable everywhere it shows up.",
    pains: [
      { title: "A logo, not a brand", text: "You have a logo, but every post, deck and flyer looks a little different." },
      { title: "Looks generic", text: "Your visuals could belong to any competitor, so nothing sticks." },
      { title: "Outgrown it", text: "The identity you started with no longer matches the business you've become." },
    ],
    includes: ["Brand discovery workshop", "Logo & wordmark design", "Typography and colour system", "Brand guidelines document", "Social media templates", "Business cards and stationery", "Files for print and digital"],
    service: "brand-identity",
    work: ["sexsea", "elan"],
    faqs: [
      { q: "What's included in a brand identity?", a: "At minimum a logo, typography and colour palette, plus guidelines that explain how to use them. Most projects also include templates and stationery." },
      { q: "How many logo options will I see?", a: "We present a small number of strong, considered routes with the reasoning behind each, then refine the one you choose." },
      { q: "Can you refresh our existing brand?", a: "Yes. We can evolve what you have so you keep recognition while fixing what isn't working." },
    ],
    color: "#d8ff42", fg: "#171717",
  },
  {
    slug: "video-editing",
    label: "Video editing",
    eyebrow: "Video editing & motion",
    title: ["Edits people", "watch to", "the end."],
    metaTitle: "Video Editing for Reels, Promos & Motion Graphics",
    metaDescription: "Reels, promotional edits and motion graphics from ADSBYNJ. We turn your footage into short-form videos sized and paced for every platform.",
    lede: "Reels, promotional edits and motion graphics — we turn your footage into short-form video that's paced, captioned and sized for every platform.",
    pains: [
      { title: "Raw footage, no time", text: "You have clips on your phone but no time to turn them into something postable." },
      { title: "Scroll-past content", text: "Videos go up but lose people in the first two seconds." },
      { title: "Inconsistent look", text: "Every reel has different fonts, captions and pacing." },
    ],
    includes: ["Instagram Reels and YouTube Shorts", "Promotional and launch edits", "Motion graphics and animated text", "Animated logos", "Captions and subtitles", "Cut-downs for every format", "A reusable motion style for your brand"],
    service: "video-editing-motion",
    work: ["veran", "nova"],
    faqs: [
      { q: "Do you shoot the footage?", a: "We focus on editing and motion. You send the footage — from a phone or a production — and we turn it into finished videos." },
      { q: "How fast is turnaround?", a: "Short-form edits typically take a few working days. Regular monthly packages run on an agreed schedule." },
      { q: "Can you work to our brand style?", a: "Yes. We use your fonts, colours and tone, or help you define a motion style if you don't have one yet." },
    ],
    color: "#c98a2e", fg: "#171717",
  },
  {
    slug: "interior-design-marketing",
    label: "Interior design marketing",
    eyebrow: "For interior designers & architects",
    title: ["Show your spaces", "the way they", "feel."],
    metaTitle: "Websites & Marketing for Interior Designers",
    metaDescription: "Portfolio websites, Instagram content, brochures and branding for interior design studios and architects. Built by ADSBYNJ to win better projects.",
    lede: "Portfolio websites, Instagram content, brochures and branding for interior design studios — so your work looks as good online as it does in person.",
    pains: [
      { title: "Projects lost in a feed", text: "Your best work is buried in Instagram posts, with nowhere to send serious clients." },
      { title: "No portfolio site", text: "Prospects ask for a portfolio and you send a PDF or a WhatsApp album." },
      { title: "Wrong enquiries", text: "You get price-shoppers instead of clients who value design." },
    ],
    includes: ["Portfolio website with project galleries", "Project case-study pages", "Instagram grid, templates and content", "Reels from site photos and walkthrough clips", "Studio brochure and lookbook", "Logo and brand refresh", "Enquiry form with budget and project type"],
    service: "website-development",
    work: [],
    faqs: [
      { q: "Do you photograph our projects?", a: "We work with your existing photos and videos. If you need new photography, we can brief your photographer so the results fit the website and feed." },
      { q: "Can we add new projects ourselves?", a: "Yes. We set up the portfolio so you can add projects, photos and descriptions without a developer." },
      { q: "Can you help with Instagram too?", a: "Yes — templates, a content calendar and reels edited from your site photos and videos, so your feed and website match." },
    ],
    color: "#e9e1d2", fg: "#171717",
  },
  {
    slug: "startup-websites",
    label: "Startup websites",
    eyebrow: "For startup founders",
    title: ["Launch-ready", "websites for", "founders."],
    metaTitle: "Startup Website Design & Development",
    metaDescription: "Launch websites for startups: clear positioning, fast build, waitlists and investor-ready pages. ADSBYNJ built sites for TryOrca and CoreFrame Technologies.",
    lede: "A launch website that explains your product in seconds, looks credible to customers and investors, and is fast to build and easy to change as you grow.",
    pains: [
      { title: "Hard to explain", text: "Your product is new, and visitors don't get what it does fast enough." },
      { title: "Moving fast", text: "Your positioning changes every few weeks and the site can't keep up." },
      { title: "Needs to look funded", text: "Investors and early customers judge credibility from your website first." },
    ],
    includes: ["Positioning and messaging help", "Homepage and key product pages", "Waitlist, sign-up or demo-booking flow", "Pricing and FAQ sections", "Investor-ready company page", "Analytics and conversion tracking", "A setup you can update quickly"],
    service: "website-development",
    work: ["tryorca", "coreframe"],
    faqs: [
      { q: "How quickly can we launch?", a: "A focused launch site can go live in a few weeks. We can also ship a strong single page first and expand afterwards." },
      { q: "Can you help with the copy?", a: "Yes. Clear messaging is half of a good startup site — we help shape headlines, explainers and calls to action." },
      { q: "Will the site grow with us?", a: "We build on modern frameworks so new pages, features and integrations can be added as the product evolves." },
    ],
    color: "#bda6f5", fg: "#171717",
  },
  {
    slug: "website-redesign",
    label: "Website redesign",
    eyebrow: "Website redesign",
    title: ["Your website,", "finally", "fixed."],
    metaTitle: "Website Redesign Services",
    metaDescription: "Outdated, slow or hard-to-use website? ADSBYNJ redesigns business websites to look current, load fast and bring in more enquiries — without losing your search rankings.",
    lede: "Outdated, slow or hard to use? We redesign business websites to look current, load fast on mobile and bring in more enquiries — without losing what already works.",
    pains: [
      { title: "Looks dated", text: "Your site no longer reflects the quality of your business." },
      { title: "Slow on mobile", text: "Most visitors are on their phones, and the site is slow or awkward to use there." },
      { title: "Afraid to break it", text: "You worry a redesign will lose your Google rankings or existing pages." },
    ],
    includes: ["Audit of your current site and analytics", "New design for desktop and mobile", "Rebuilt pages with faster loading", "Content and structure clean-up", "Redirects so old links and rankings carry over", "SEO titles, descriptions and structured data", "Analytics and enquiry tracking"],
    service: "website-development",
    work: ["coreframe", "tryorca"],
    faqs: [
      { q: "Will we lose our Google rankings?", a: "We map old pages to new ones and set up redirects, keep important content, and add proper SEO metadata so rankings carry over." },
      { q: "Can you keep our existing content?", a: "Yes. We review what you have, keep what works, and rewrite or restructure the rest." },
      { q: "Do we have to change platforms?", a: "Not necessarily. We'll recommend staying or moving based on speed, cost and how easily you can update the site." },
    ],
    color: "#f5c6cb", fg: "#171717",
  },
]

export const getLanding = (slug: string) => landings.find((l) => l.slug === slug)
