import { getLegalPolicyBySlug } from "@/components/compliance/legalPolicies"
import { createSocialImage, ogSize } from "@/lib/og"

export const alt = "School policy of Sankat Mochan Academy"
export const size = ogSize
export const contentType = "image/png"

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const policy = getLegalPolicyBySlug(slug)

  return createSocialImage({
    eyebrow: "School Policy",
    title: policy?.title ?? "School Policies",
    description:
      policy?.description ??
      "Legal policies and public information for Sankat Mochan Academy.",
  })
}
