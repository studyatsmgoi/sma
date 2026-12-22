import { createSocialImage, ogSize } from "@/lib/og"

export const alt = "Legal and school policies at Sankat Mochan Academy"
export const size = ogSize
export const contentType = "image/png"

export default async function Image() {
  return createSocialImage({
    eyebrow: "Legal",
    title: "Legal & School Policies",
    description: "School policies and public information, presented in one place.",
  })
}
