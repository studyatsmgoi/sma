import { createSocialImage, ogSize } from "@/lib/og"

export const alt = "Contact Sankat Mochan Academy"
export const size = ogSize
export const contentType = "image/png"

export default async function Image() {
  return createSocialImage({
    eyebrow: "Contact",
    title: "Contact Sankat Mochan Academy",
    description:
      "Reach the school office for admissions, visits, and academic enquiries.",
  })
}
