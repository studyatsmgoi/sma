import { getDocumentBySlug } from "@/components/documents/documents"
import { createSocialImage, ogSize } from "@/lib/og"

export const alt = "Public document of Sankat Mochan Academy"
export const size = ogSize
export const contentType = "image/png"

export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const document = getDocumentBySlug(slug)

  return createSocialImage({
    eyebrow: "Public Document",
    title: document?.title ?? "Public Documents",
    description:
      document?.description ??
      "Mandatory public disclosure documents and official school information.",
  })
}
