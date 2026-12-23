import type { Metadata } from "next"

export const siteConfig = {
  name: "Sankat Mochan Academy",
  shortName: "SMA",
  url: "https://sankatmochanacademy.com",
  description:
    "Sankat Mochan Academy in Kariya Bajhana, Kurebhar, Sultanpur, Uttar Pradesh, offers a caring learning environment built on strong fundamentals, values, and steady student growth.",
  locale: "en_IN",
  email: "sankatmochanacademy780@gmail.com",
  telephone: ["8880711168", "7007959556"],
  address: "Kariya Bajhana, Kurebhar, Sultanpur, Uttar Pradesh",
  keywords: [
    "Sankat Mochan Academy",
    "SMA Sultanpur",
    "school in Sultanpur",
    "school in Uttar Pradesh",
    "Kariya Bajhana school",
    "student admissions Sultanpur",
    "Sultanpur academy",
  ],
} as const

type PageSeo = {
  title: string
  description: string
  path: string
  type?: "website" | "article"
  keywords?: string[]
}

export function createPageMetadata({
  title,
  description,
  path,
  type = "website",
  keywords,
}: PageSeo): Metadata {
  const socialTitle = `${title} | ${siteConfig.name}`

  return {
    title,
    description,
    keywords: [...siteConfig.keywords, ...(keywords ?? [])],
    alternates: {
      canonical: path,
      languages: {
        "en-IN": path,
        "x-default": path,
      },
    },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url: path,
      siteName: siteConfig.name,
      title: socialTitle,
      description,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
    },
  }
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "School",
  "@id": `${siteConfig.url}/#school`,
  name: siteConfig.name,
  alternateName: siteConfig.shortName,
  url: siteConfig.url,
  description: siteConfig.description,
  image: `${siteConfig.url}/opengraph-image`,
  email: siteConfig.email,
  telephone: siteConfig.telephone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kariya Bajhana, Kurebhar",
    addressLocality: "Sultanpur",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
}
