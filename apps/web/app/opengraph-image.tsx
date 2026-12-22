import { createSocialImage, ogSize } from "@/lib/og"

export const alt = "Sankat Mochan Academy, Sultanpur, Uttar Pradesh"
export const size = ogSize
export const contentType = "image/png"

export default async function Image() {
  return createSocialImage({
    eyebrow: "Sankat Mochan Academy",
    title: "Learning with care, purpose, and confidence.",
    description:
      "A school in Sultanpur, Uttar Pradesh, focused on strong foundations, character, and steady student growth.",
  })
}
