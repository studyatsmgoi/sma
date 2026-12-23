import type { Metadata } from "next"
import { notFound } from "next/navigation"

import {
  ComplianceShell,
  DetailGrid,
  PolicySections,
} from "@/components/compliance/ComplianceShell"
import { DocumentAttachments } from "@/components/documents/DocumentAttachments"
import { DocumentPdfPreview } from "@/components/documents/DocumentPdfPreview"
import { DocumentTables } from "@/components/documents/DocumentTables"
import {
  documents,
  getDocumentBySlug,
} from "@/components/documents/documents"
import { createPageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return documents.map((document) => ({ slug: document.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const document = getDocumentBySlug(slug)

  if (!document) {
    return createPageMetadata({
      title: "Document Not Found",
      description: "The requested public document could not be found.",
      path: `/documents/${slug}`,
    })
  }

  return createPageMetadata({
    title: document.title,
    description: document.description,
    path: `/documents/${slug}`,
  })
}

export default async function DocumentPage({ params }: Props) {
  const { slug } = await params
  const document = getDocumentBySlug(slug)

  if (!document) notFound()

  const primaryAttachment = document.attachments[0]

  return (
    <ComplianceShell
      eyebrow={document.category}
      title={document.title}
      description={document.description}
      actions={[
        {
          href: "/mandatory-public-disclosure",
          label: "Back to Disclosure",
          variant: "default",
        },
        ...(primaryAttachment
          ? [
              {
                href: primaryAttachment.href,
                label: "Open Attachment",
                variant: "outline" as const,
                external: primaryAttachment.external,
              },
            ]
          : []),
      ]}
    >
      <DetailGrid
        title="Document details"
        description="Verified public information about this document."
        items={document.details}
      />

      {document.sections.length > 0 ? (
        <PolicySections
          title="About this document"
          sections={document.sections}
        />
      ) : null}

      {document.tables && document.tables.length > 0 ? (
        <DocumentTables tables={document.tables} />
      ) : null}

      <DocumentAttachments
        title="Document attachment"
        description="Open or download the published copy of this document."
        attachments={document.attachments}
      />

      {primaryAttachment?.href.startsWith("/docs/") &&
      primaryAttachment.href.endsWith(".pdf") ? (
        <DocumentPdfPreview
          src={primaryAttachment.href}
          title={document.title}
        />
      ) : null}
    </ComplianceShell>
  )
}
