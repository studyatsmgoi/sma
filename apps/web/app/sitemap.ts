import type { MetadataRoute } from "next"

import { legalPages } from "@/components/compliance/compliance"
import { documents } from "@/components/documents/documents"
import { siteConfig } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/about",
    "/gallery",
    "/contact",
    "/legal",
    "/mandatory-public-disclosure",
  ]

  const allRoutes = [
    ...routes,
    ...documents.map((document) => `/documents/${document.slug}`),
    ...legalPages
      .map((policy) => policy.href)
      .filter((href): href is string => Boolean(href)),
  ]

  return [...new Set(allRoutes)].map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority:
      route === ""
        ? 1
        : routes.includes(route)
          ? 0.8
          : 0.6,
  }))
}