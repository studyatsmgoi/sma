import {
  ComplianceShell,
  DetailGrid,
  PolicySections,
  ResourceGrid,
} from "@/components/compliance/ComplianceShell"
import { DocumentTables } from "@/components/documents/DocumentTables"
import {
  academicCalendarSections,
  feeStructureTable,
  infrastructureTables,
  linkDocuments,
  pocsoDetails,
  ptaDetails,
  schoolManagingCommitteeTable,
  staffTable,
} from "@/components/documents/documents"
import { createPageMetadata } from "@/lib/seo"
import {
  academicResources,
  additionalComplianceResources,
  cbseReferenceLinks,
  disclosureDocuments,
  infrastructureSnapshot,
  schoolIdentity,
  staffSnapshot,
} from "@/components/compliance/compliance"

export const metadata = createPageMetadata({
  title: "Mandatory Public Disclosure",
  description:
    "Mandatory Public Disclosure page for Sankat Mochan Academy, including public information, certificate routes, academic resources, and compliance references.",
  path: "/mandatory-public-disclosure",
})

function MandatoryPublicDisclosurePage() {
  return (
    <ComplianceShell
      eyebrow="Mandatory Public Disclosure"
      title="Public disclosure information for Sankat Mochan Academy."
      description="This section brings together the school's public information, certificates, and key documents in one place for parents and visitors."
      actions={[
        {
          href: "/contact",
          label: "Contact School Office",
          variant: "default",
        },
        {
          href: "https://saras.cbse.gov.in/SARAS/Circulars/Circular3.pdf",
          label: "Open CBSE Appendix IX",
          external: true,
        },
      ]}
    >
      <DetailGrid
        title="A. General Information"
        description="Core school identity and contact details."
        items={schoolIdentity}
      />

      <ResourceGrid
        title="B. Documents and Information"
        description="Key public disclosure documents and certificates."
        items={linkDocuments(disclosureDocuments)}
      />

      <ResourceGrid
        title="Additional Public Documents"
        description="Supporting school documents and committee information."
        items={linkDocuments(additionalComplianceResources)}
      />

      <ResourceGrid
        title="C. Result and Academics"
        description="Academic documents published for parents and visitors."
        items={linkDocuments(academicResources)}
      />

      <DetailGrid
        title="D. Staff (Teaching)"
        description="Staff details as shared for public disclosure."
        items={staffSnapshot}
      />

      <DetailGrid
        title="E. School Infrastructure"
        description="Key infrastructure details from the school's public disclosure."
        items={infrastructureSnapshot}
      />

      <DocumentTables
        tables={[
          feeStructureTable,
          ...infrastructureTables,
          schoolManagingCommitteeTable,
          staffTable,
        ]}
      />

      <DetailGrid
        title="PTA Executive Committee"
        description="Parents Teachers Association office bearers and representatives."
        items={ptaDetails}
      />

      <DetailGrid
        title="POCSO / Internal Complaints Committee"
        description="Committee members and school safety measures."
        items={pocsoDetails}
      />

      <DetailGrid
        title="Annual Academic Calendar"
        items={[{ label: "Academic Session", value: "2026–27" }]}
      />

      <PolicySections
        title="Annual Academic Calendar Events"
        sections={academicCalendarSections}
      />

      <ResourceGrid
        title="Official CBSE References"
        description="Primary source material used to structure this disclosure area."
        items={cbseReferenceLinks}
      />
    </ComplianceShell>
  )
}

export default MandatoryPublicDisclosurePage
