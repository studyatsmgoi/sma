import type { Metadata } from "next"

export const siteConfig = {
  name: "Sankat Mochan Academy",
  shortName: "SMA",
  url: "https://sankatmochanacademy.com",
  description:
    "Sankat Mochan Academy in Kariya Bajhna, Sultanpur, Uttar Pradesh, offers a caring learning environment built on strong fundamentals, values, and steady student growth.",
  locale: "en_IN",
  email: "contact@sankatmochanacademy.com",
  telephone: ["+91 9198634977", "+91 8960788977"],
  address: "Kariya Bajhna, Sultanpur, Uttar Pradesh, India",
  keywords: [
    "Sankat Mochan Academy",
    "SMA Sultanpur",
    "school in Sultanpur",
    "school in Uttar Pradesh",
    "Kariya Bajhna school",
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
    streetAddress: "Kariya Bajhna",
    addressLocality: "Sultanpur",
    addressRegion: "Uttar Pradesh",
    addressCountry: "IN",
  },
}
