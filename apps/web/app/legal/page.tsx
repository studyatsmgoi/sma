import {
  ComplianceShell,
  ResourceGrid,
} from "@/components/compliance/ComplianceShell"
import { legalPages } from "@/components/compliance/compliance"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "Legal & School Policies",
  description:
    "Official legal policies, compliance documents, and governance information of Sankat Mochan Academy.",
  path: "/legal",
})

function LegalIndexPage() {
  return (
    <ComplianceShell
      eyebrow="School Governance"
      title="Legal & School Policies"
      description="This policy register sets out SANKAT MOCHAN ACADEMY's standards for student welfare, school operations and public communication. The Academy is applying for CBSE affiliation; these pages do not represent affiliation as granted. School-specific contacts, schedules and procedures are maintained through approved school records and applicable law."
      actions={[
        {
          href: "/mandatory-public-disclosure",
          label: "Mandatory Public Disclosure",
          variant: "default",
        },
      ]}
    >
      <ResourceGrid
        title="Policy register"
        description="Select a policy to read its scope, responsibilities, operating safeguards and review process."
        items={legalPages}
      />
    </ComplianceShell>
  )
}

export default LegalIndexPage
