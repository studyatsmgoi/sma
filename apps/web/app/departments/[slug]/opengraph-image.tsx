import { getDepartmentBySlug } from "@/components/departments/departments"
import { createSocialImage, ogSize } from "@/lib/og"

export const alt = "Department at Sankat Mochan Academy"
export const size = ogSize
export const contentType = "image/png"

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const department = getDepartmentBySlug(slug)

  return createSocialImage({
    eyebrow: "Department",
    title: department ? `${department.name} Department` : "Departments at SMA",
    description:
      department?.shortDescription ??
      "Explore the academic and support teams at Sankat Mochan Academy.",
  })
}
