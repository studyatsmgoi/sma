import { createSocialImage, ogSize } from "@/lib/og"

export const alt = "About Sankat Mochan Academy"
export const size = ogSize
export const contentType = "image/png"

export default async function Image() {
  return createSocialImage({
    eyebrow: "About SMA",
    title: "About Sankat Mochan Academy",
    description:
      "A caring school community built on values, steady learning, and long-term student growth.",
  })
}
