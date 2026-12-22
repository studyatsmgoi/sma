import { createSocialImage, ogSize } from "@/lib/og"

export const alt = "Mandatory Public Disclosure of Sankat Mochan Academy"
export const size = ogSize
export const contentType = "image/png"

export default async function Image() {
  return createSocialImage({
    eyebrow: "Public Disclosure",
    title: "Mandatory Public Disclosure",
    description:
      "Public disclosure information, certificates, and official documents.",
  })
}
