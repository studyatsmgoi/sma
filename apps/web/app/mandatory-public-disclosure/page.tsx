import {
  ComplianceShell,
  DetailGrid,
  ResourceGrid,
} from "@/components/compliance/ComplianceShell"
import { linkDocuments } from "@/components/documents/documents"
import { createPageMetadata } from "@/lib/seo"
import {
  academicResources,
  additionalComplianceResources,
  cbseReferenceLinks,
  disclosureDocuments,
  infrastructureSnapshot,
  schoolIdentity,
  staffSnapshot,
  websiteInformationResources,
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
      title="Public disclosure structure aligned to current CBSE website requirements."
      description="This section is structured around CBSE&apos;s Mandatory Public Disclosure categories, with direct routes for key safety certificates and supporting school information."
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
        description="Core school identity fields expected under the Mandatory Public Disclosure format."
        items={schoolIdentity}
      />

      <ResourceGrid
        title="B. Documents and Information"
        description="These are the core public disclosure document slots referenced by CBSE under Appendix IX."
        items={linkDocuments(disclosureDocuments)}
      />

      <ResourceGrid
        title="Additional Essential Compliance Resources"
        description="These routes help cover the requested certificate pages and operational public-compliance access points."
        items={linkDocuments(additionalComplianceResources)}
      />

      <ResourceGrid
        title="Website Information Expected Beyond The Core MPD Grid"
        description="These pages support the broader CBSE website expectations around affiliation status, infrastructure, teacher details, student strength, annual reporting, and public information access."
        items={websiteInformationResources}
      />

      <ResourceGrid
        title="C. Result and Academics"
        description="Academic, fee, SMC, PTA, and result pages prepared for verified annual updates."
        items={academicResources}
      />

      <DetailGrid
        title="D. Staff (Teaching)"
        description="Appendix IX expects staff snapshots including principal, teacher counts, section ratio, and support staff roles."
        items={staffSnapshot}
      />

      <DetailGrid
        title="E. School Infrastructure"
        description="Update these values with verified current infrastructure details and inspection media links."
        items={infrastructureSnapshot}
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
