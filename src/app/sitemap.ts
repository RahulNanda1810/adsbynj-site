import type { MetadataRoute } from "next"
import { site } from "@/data/site"
import { projects } from "@/data/projects"
import { services } from "@/data/services"
import { industries } from "@/data/industries"
import { insights } from "@/data/content"

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string) => ({ url: `${site.url}${p}`, lastModified: new Date() })
  return [
    u("/"), u("/work"), u("/services"), u("/industries"), u("/studio"), u("/studio/careers"), u("/insights"), u("/contact"), u("/privacy"), u("/terms"),
    ...projects.map((p) => u(`/work/${p.slug}`)),
    ...services.map((s) => u(`/services/${s.slug}`)),
    ...industries.map((i) => u(`/industries/${i.slug}`)),
    ...insights.map((i) => u(`/insights/${i.slug}`)),
  ]
}
