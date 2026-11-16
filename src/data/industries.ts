export type Industry = {
  slug: string
  name: string
  short: string
  bg: string
  fg: string
  image?: { src: string; alt: string }
  intro: string
  focus: string[]
  related: string[]
  primary?: boolean
}

export const industries: Industry[] = [
  { slug: "beauty", name: "Beauty & Skincare", short: "Beauty", bg: "#f5c6cb", fg: "#171717", primary: true,
    image: { src: "/images/work/sexsea-texture.jpg", alt: "Cream texture" },
    intro: "Beauty is bought with the eyes before the skin. We build skincare and cosmetics brands that look as good on a shelf as they do in a 9:16 frame.",
    focus: ["Launch campaigns", "Packaging & identity", "Texture-led content", "Creator & UGC direction", "DTC e-commerce"], related: ["sexsea"] },
  { slug: "fashion", name: "Fashion & Apparel", short: "Fashion", bg: "#171717", fg: "#f3eee3", primary: true,
    image: { src: "/images/work/veran-2.jpg", alt: "Red satin shirt in sunlight" },
    intro: "Drops, lookbooks, campaigns and the stores that sell them. We give fashion labels a point of view and the visual system to repeat it every season.",
    focus: ["Drop campaigns", "Lookbooks & editorial", "Social-first film", "Web drop pages", "Retail & pop-ups"], related: ["veran"] },
  { slug: "fragrance", name: "Fragrance & Luxury", short: "Fragrance", bg: "#120d08", fg: "#f3eee3", primary: true,
    image: { src: "/images/work/elan-splash.jpg", alt: "Amber liquid splash" },
    intro: "You can't photograph a scent — so we build the world around it. Luxury codes, cinematic film and restraint in all the right places.",
    focus: ["Launch films", "3D product & packaging", "Flagship & retail", "Print & editorial", "Gifting campaigns"], related: ["elan"] },
  { slug: "technology", name: "Technology & Wearables", short: "Tech", bg: "#bda6f5", fg: "#171717", primary: true,
    image: { src: "/images/work/nova-wrist.jpg", alt: "Smartwatch on a wrist" },
    intro: "Specs don't sell; feelings do. We launch products and apps with human stories, clean product film and performance creative that scales.",
    focus: ["Product launches", "3D renders & motion", "Performance ad systems", "Landing pages & onboarding", "App store creative"], related: ["nova"] },
  { slug: "food", name: "Food & Beverage", short: "Food", bg: "#f47b51", fg: "#171717", primary: true,
    image: { src: "/images/work/rooted-pack.jpg", alt: "Kraft takeaway packaging" },
    intro: "Appetite first. Restaurant brands, packaged goods and drinks — built from the plate up, with photography that makes people order.",
    focus: ["Identity & packaging", "Menu & in-store", "Food photography", "Instagram handling", "Delivery-app creative"], related: ["rooted"] },
  { slug: "hospitality", name: "Hospitality & Travel", short: "Hospitality", bg: "#e9e1d2", fg: "#171717",
    intro: "Hotels, restaurants, destinations. We shape the brand, the booking journey and the content that makes people want to be there.",
    focus: ["Brand & wayfinding", "Booking websites", "Destination film", "Social & influencer programs"], related: ["rooted"] },
  { slug: "healthcare", name: "Healthcare & Wellness", short: "Health", bg: "#d8ff42", fg: "#171717",
    intro: "Clear, warm and credible. Clinics, wellness brands and health products that people trust before they even read the small print.",
    focus: ["Brand identity", "Patient-friendly websites", "Educational content", "Local campaigns"], related: ["sexsea"] },
  { slug: "real-estate", name: "Real Estate & Architecture", short: "Real Estate", bg: "#171717", fg: "#f3eee3",
    intro: "Developments, studios and property brands sold through atmosphere — renders, film and launch campaigns that make space feel like story.",
    focus: ["Project branding", "Launch films & CGI", "Brochures & microsites", "Signage & hoardings"], related: ["elan"] },
  { slug: "education", name: "Education & Learning", short: "Education", bg: "#f3eee3", fg: "#171717",
    intro: "Schools, courses, creators and ed-tech. Brands that make learning look like something you'd choose on a Saturday.",
    focus: ["Brand & campaigns", "Course landing pages", "Social content systems", "Enrolment creative"], related: ["nova"] },
  { slug: "finance", name: "Finance & Fintech", short: "Finance", bg: "#bda6f5", fg: "#171717",
    intro: "Money brands that feel human. We simplify the complicated and give financial products a voice people actually want to listen to.",
    focus: ["Brand strategy", "Product marketing", "Explainer films", "Performance creative"], related: ["nova"] },
  { slug: "entertainment", name: "Entertainment & Culture", short: "Entertainment", bg: "#e00000", fg: "#f3eee3",
    intro: "Artists, labels, festivals and platforms. Loud identities, fast content and campaigns built for moments.",
    focus: ["Event & tour branding", "Key art & posters", "Social hype campaigns", "Merch & visuals"], related: ["veran"] },
  { slug: "automotive", name: "Automotive & Mobility", short: "Automotive", bg: "#171717", fg: "#f3eee3",
    intro: "From launch films to dealer campaigns — cinematic, precise and built to move product.",
    focus: ["Launch campaigns", "CGI & film", "Dealer & retail kits", "Digital configurators"], related: ["nova"] },
  { slug: "lifestyle", name: "Lifestyle & Consumer", short: "Lifestyle", bg: "#f47b51", fg: "#171717",
    intro: "Home, fitness, pets, play. Everyday brands with a personality strong enough to stand out in a scrolling feed.",
    focus: ["Brand identity", "Packaging", "Always-on social", "DTC web"], related: ["rooted", "sexsea"] },
  { slug: "b2b", name: "B2B & Professional Services", short: "B2B", bg: "#e9e1d2", fg: "#171717",
    intro: "Serious businesses, unserious templates. We give B2B brands the clarity and confidence usually reserved for consumer names.",
    focus: ["Positioning & messaging", "Websites & decks", "Thought-leadership content", "LinkedIn programs"], related: ["nova"] },
]

export const primaryIndustries = industries.filter((i) => i.primary)
export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug)
