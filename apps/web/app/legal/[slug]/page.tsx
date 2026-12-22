import type { Metadata } from "next"
import { notFound } from "next/navigation"

import {
  ComplianceShell,
  PolicySections,
} from "@/components/compliance/ComplianceShell"
import {
  getLegalPolicyBySlug,
  getLegalPolicySections,
  legalPolicies,
} from "@/components/compliance/legalPolicies"
import { createPageMetadata } from "@/lib/seo"

type PolicyPageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return legalPolicies.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PolicyPageProps): Promise<Metadata> {
  const { slug } = await params
  const policy = getLegalPolicyBySlug(slug)

  if (!policy) {
    return createPageMetadata({
      title: "Policy Not Found",
      description: "The requested school policy could not be found.",
      path: `/legal/${slug}`,
    })
  }

  return createPageMetadata({
    title: policy.title,
    description: policy.description,
    path: `/legal/${slug}`,
  })
}

export default async function LegalPolicyPage({ params }: PolicyPageProps) {
  const { slug } = await params
  const policy = getLegalPolicyBySlug(slug)

  if (!policy) notFound()

  return (
    <ComplianceShell
      eyebrow="School Policy"
      title={policy.title}
      description={policy.description}
      actions={[
        {
          href: "/legal",
          label: "All Legal Policies",
          variant: "default",
        },
      ]}
    >
      <PolicySections
        title="Policy framework"
        description="The standards below explain the Academy's responsibilities, operational safeguards and routes for review."
        sections={getLegalPolicySections(policy)}
      />
    </ComplianceShell>
  )
}
