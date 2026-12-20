import type { MetadataRoute } from "next"
import { site } from "@/data/site"
import { projects } from "@/data/projects"
import { services } from "@/data/services"
import { industries } from "@/data/industries"
import { insights } from "@/data/content"
import { landings } from "@/data/landing"

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, priority = 0.6) => ({ url: `${site.url}${p}`, lastModified: new Date(), priority })
  return [
    u("/", 1), u("/work", 0.9), u("/services", 0.9), u("/contact", 0.9), u("/studio", 0.7), u("/industries"), u("/studio/careers", 0.3), u("/insights", 0.5), u("/museum", 0.6), u("/privacy", 0.2), u("/terms", 0.2),
    ...projects.map((p) => u(`/work/${p.slug}`, p.kind === "client" ? 0.9 : 0.5)),
    ...services.map((s) => u(`/services/${s.slug}`, 0.8)),
    ...landings.map((l) => u(`/${l.slug}`, 0.8)),
    ...industries.map((i) => u(`/industries/${i.slug}`)),
    ...insights.map((i) => u(`/insights/${i.slug}`)),
  ]
}
