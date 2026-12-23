import type { DisclosureDetail } from "@/components/compliance/compliance"
import {
  academicResources,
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
  "Recognition Certificate under RTE Act": "recognition-certificate",
  "Building Safety Certificate": "building-safety",
  "Fire Safety Certificate": "fire-safety",
  "DEO Certificate / School Self-Certification": "self-certification",
  "Water, Health and Sanitation Certificate": "water-sanitation",
  "Land Certificate": "land",
  "Infrastructure Details": "infrastructure-details",
  "Staff Statement": "staff-statement",
  "School Management Committee": "school-management-committee",
  "Parents Teachers Association": "parents-teachers-association",
  "POCSO Committee": "pocso-committee",
  "Transfer Certificate Format": "transfer-certificate-format",
  "CBSE Circular 04/2025 (NOC Clarification)": "cbse-noc-circular",
  "Fee Structure": "fee-structure",
  "Annual Academic Calendar": "annual-academic-calendar",
  "Holiday List": "holiday-list",
}

function documentSlug(title: string): string {
  return documentSlugByTitle[title] ?? title
}

const certificateBySlug = new Map<string, (typeof certificatePages)[number]>(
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

function resourceDescription(title: string): string {
  const resource = [
    ...disclosureDocuments,
    ...additionalComplianceResources,
    ...academicResources,
  ].find((item) => item.title === title)

  return resource?.description ?? pendingValue
}

function resourceDocument(
  title: string,
  slug: string,
  attachments: DocumentAttachment[] = [],
  category = "Public Disclosure",
  sections?: DocumentSection[]
): PublicDocument {
  const description = resourceDescription(title)

  return {
    slug,
    title,
    category,
    description,
    details: [
      {
        label: "Document status",
        value:
          attachments.length > 0
            ? "Published copy available on this page."
            : pendingValue,
      },
    ],
    sections:
      sections && sections.length > 0
        ? sections
        : [{ title: "About this document", paragraphs: [description] }],
    attachments,
  }
}

function certificateDocument(
  title: string,
  slug: string,
  attachments: DocumentAttachment[] = []
): PublicDocument {
  const certificate = certificateBySlug.get(slug)
  if (!certificate) return resourceDocument(title, slug, attachments)

  return {
    slug,
    title,
    category: "Certificate Disclosure",
    description: certificate.description,
    details: [
      {
        label: "Document status",
        value:
          attachments.length > 0
            ? "Published copy available on this page."
            : pendingValue,
      },
      ...certificateDetails(slug),
    ],
    sections: [
      { title: "About this certificate", paragraphs: [certificate.description] },
    ],
    attachments,
  }
}

export const documents: PublicDocument[] = [
  resourceDocument(
    "Affiliation / Upgradation / Extension Letter",
    documentSlug("Affiliation / Upgradation / Extension Letter")
  ),
  resourceDocument(
    "Society / Trust / Company Registration",
    documentSlug("Society / Trust / Company Registration"),
    [
      {
        label: "Trust Deed",
        href: "/docs/trust_deed.pdf",
        format: "PDF",
      },
    ]
  ),
  resourceDocument(
    "Recognition Certificate under RTE Act",
    documentSlug("Recognition Certificate under RTE Act"),
    [
      {
        label: "Recognition Letter",
        href: "/docs/recognisation_letter.pdf",
        format: "PDF",
      },
    ]
  ),
  certificateDocument("Building Safety Certificate", "building-safety", [
    {
      label: "Building Safety Certificate",
      href: "/docs/building_certificate.pdf",
      format: "PDF",
    },
  ]),
  certificateDocument("Fire Safety Certificate", "fire-safety", [
    {
      label: "Fire Safety Certificate",
      href: "/docs/fire_safety.pdf",
      format: "PDF",
    },
  ]),
  resourceDocument(
    "DEO Certificate / School Self-Certification",
    documentSlug("DEO Certificate / School Self-Certification"),
    [
      {
        label: "Self Certification",
        href: "/docs/self_certification.pdf",
        format: "PDF",
      },
    ]
  ),
  certificateDocument("Water, Health and Sanitation Certificate", "water-sanitation", [
    {
      label: "Water, Health and Sanitation Certificate",
      href: "/docs/water.pdf",
      format: "PDF",
    },
  ]),
  certificateDocument("Land Certificate", "land", [
    {
      label: "Land Certificate",
      href: "/docs/land_certificate.pdf",
      format: "PDF",
    },
  ]),
  resourceDocument(
    "Infrastructure Details",
    documentSlug("Infrastructure Details"),
    [
      {
        label: "Infrastructure Details",
        href: "/docs/infrastructure-details.pdf",
        format: "PDF",
      },
    ]
  ),
  resourceDocument(
    "Staff Statement",
    documentSlug("Staff Statement"),
    [
      {
        label: "Staff Statement",
        href: "/docs/staff-statement.pdf",
        format: "PDF",
      },
    ]
  ),
  resourceDocument(
    "School Management Committee",
    documentSlug("School Management Committee"),
    [
      {
        label: "School Management Committee",
        href: "/docs/smc.pdf",
        format: "PDF",
      },
    ]
  ),
  resourceDocument(
    "Parents Teachers Association",
    documentSlug("Parents Teachers Association"),
    [
      {
        label: "Parents Teachers Association",
        href: "/docs/pta.pdf",
        format: "PDF",
      },
    ]
  ),
  resourceDocument(
    "POCSO Committee",
    documentSlug("POCSO Committee"),
    [
      {
        label: "POCSO Committee",
        href: "/docs/pocso.pdf",
        format: "PDF",
      },
    ]
  ),
  resourceDocument(
    "Transfer Certificate Format",
    documentSlug("Transfer Certificate Format"),
    [
      {
        label: "Transfer Certificate Format",
        href: "/docs/tc-format.pdf",
        format: "PDF",
      },
    ]
  ),
  resourceDocument(
    "CBSE Circular 04/2025 (NOC Clarification)",
    documentSlug("CBSE Circular 04/2025 (NOC Clarification)"),
    [
      {
        label: "CBSE Circular 04/2025 - NOC Clarification",
        href: "/docs/noc.pdf",
        format: "PDF",
      },
    ],
    "CBSE Circular",
    [
      {
        title: "About this circular",
        paragraphs: [
          "This CBSE circular clarifies the position regarding No Objection Certificate (NOC) requirements for affiliation in certain cases/states, as issued by CBSE.",
          "Official source: https://saras.cbse.gov.in/saras/Circulars/Circular04_2025638757507350885363.pdf",
        ],
      },
    ]
  ),
  resourceDocument(
    "Fee Structure",
    documentSlug("Fee Structure"),
    [
      {
        label: "Fee Structure",
        href: "/docs/fee-structure.pdf",
        format: "PDF",
      },
    ],
    "Academics"
  ),
  resourceDocument(
    "Annual Academic Calendar",
    documentSlug("Annual Academic Calendar"),
    [
      {
        label: "Annual Academic Calendar",
        href: "/docs/academic_calender.pdf",
        format: "PDF",
      },
    ],
    "Academics"
  ),
  resourceDocument(
    "Holiday List",
    documentSlug("Holiday List"),
    [
      {
        label: "Holiday List",
        href: "/docs/holiday-list.pdf",
        format: "PDF",
      },
    ],
    "Academics"
  ),
]

export function getDocumentBySlug(slug: string) {
  return documents.find((document) => document.slug === slug)
}

export function linkDocuments<
  T extends { title: string; href?: string; status?: "available" | "pending" },
>(items: T[]): T[] {
  return items.map((item) => {
    const slug = documentSlugByTitle[item.title]
    if (!slug) return item
    const doc = getDocumentBySlug(slug)
    const hasAttachments = (doc?.attachments.length ?? 0) > 0
    return {
      ...item,
      href: item.href ?? `/documents/${slug}`,
      status: hasAttachments ? "available" : item.status,
    }
  })
}