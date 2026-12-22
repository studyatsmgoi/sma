import type { DisclosureDetail } from "@/components/compliance/compliance"
import {
  additionalComplianceResources,
  certificatePages,
  disclosureDocuments,
} from "@/components/compliance/compliance"

export type DocumentAttachment = {
  label: string
  href: string
  format?: string
  external?: boolean
}

export type DocumentSection = {
  title: string
  paragraphs: string[]
}

export type PublicDocument = {
  slug: string
  title: string
  category: string
  description: string
  details: DisclosureDetail[]
  sections: DocumentSection[]
  attachments: DocumentAttachment[]
}

const pendingValue = "To be updated by school administration"

const documentSlugByTitle: Record<string, string> = {
  "Affiliation / Upgradation / Extension Letter": "affiliation-letter",
  "Society / Trust / Company Registration": "society-registration",
  "No Objection Certificate (NOC)": "noc",
  "Recognition Certificate under RTE Act": "recognition-certificate",
  "Building Safety Certificate": "building-safety",
  "Fire Safety Certificate": "fire-safety",
  "DEO Certificate / School Self-Certification": "deo-certificate",
  "Water, Health and Sanitation Certificate": "water-sanitation",
  "Land Certificate": "land",
}

function documentSlug(title: string): string {
  return documentSlugByTitle[title] ?? title
}

const certificateBySlug = new Map<
  string,
  (typeof certificatePages)[number]
>(
  certificatePages.map((certificate) => [certificate.slug, certificate])
)

function certificateDetails(slug: string): DisclosureDetail[] {
  const certificate = certificateBySlug.get(slug)
  if (!certificate) return []

  return [
    { label: "Issuing authority", value: certificate.issuingAuthority },
    {
      label: "CBSE requirement",
      value: certificate.cbseRequirement.replaceAll("&apos;", "'"),
    },
    { label: "Validity note", value: certificate.validityNote },
    ...certificate.schoolDetails
      .filter((detail) => detail.label !== "Document upload")
      .map((detail) => ({
        label: detail.label,
        value:
          detail.value === "Pending upload of self-attested copy"
            ? pendingValue
            : detail.value,
      })),
  ]
}

function resourceDocument(
  title: string,
  slug: string,
  category = "Public Disclosure"
): PublicDocument {
  const resource = [...disclosureDocuments, ...additionalComplianceResources].find(
    (item) => item.title === title
  )

  return {
    slug,
    title,
    category,
    description: resource?.description ?? pendingValue,
    details: [{ label: "Document status", value: pendingValue }],
    sections: resource
      ? [{ title: "About this document", paragraphs: [resource.description] }]
      : [],
    attachments: [],
  }
}

function certificateDocument(title: string, slug: string): PublicDocument {
  const certificate = certificateBySlug.get(slug)
  if (!certificate) return resourceDocument(title, slug)

  return {
    slug,
    title,
    category: "Certificate Disclosure",
    description: certificate.description,
    details: certificateDetails(slug),
    sections: [
      { title: "About this certificate", paragraphs: [certificate.description] },
    ],
    attachments: [],
  }
}

export const documents: PublicDocument[] = [
  resourceDocument(
    "Affiliation / Upgradation / Extension Letter",
    documentSlug("Affiliation / Upgradation / Extension Letter")
  ),
  resourceDocument(
    "Society / Trust / Company Registration",
    documentSlug("Society / Trust / Company Registration")
  ),
  resourceDocument(
    "No Objection Certificate (NOC)",
    documentSlug("No Objection Certificate (NOC)")
  ),
  resourceDocument(
    "Recognition Certificate under RTE Act",
    documentSlug("Recognition Certificate under RTE Act")
  ),
  certificateDocument("Building Safety Certificate", "building-safety"),
  certificateDocument("Fire Safety Certificate", "fire-safety"),
  resourceDocument(
    "DEO Certificate / School Self-Certification",
    documentSlug("DEO Certificate / School Self-Certification")
  ),
  certificateDocument(
    "Water, Health and Sanitation Certificate",
    "water-sanitation"
  ),
  certificateDocument("Land Certificate", "land"),
]

export function getDocumentBySlug(slug: string) {
  return documents.find((document) => document.slug === slug)
}

export function linkDocuments<T extends { title: string; href?: string }>(
  items: T[]
): T[] {
  return items.map((item) => {
    const slug = documentSlugByTitle[item.title]
    if (!slug || item.href) return item
    return { ...item, href: `/documents/${slug}` }
  })
}
