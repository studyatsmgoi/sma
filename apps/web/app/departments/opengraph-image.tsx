import { createSocialImage, ogSize } from "@/lib/og"

export const alt = "Departments at Sankat Mochan Academy"
export const size = ogSize
export const contentType = "image/png"

export default async function Image() {
  return createSocialImage({
    eyebrow: "Academics",
    title: "Departments at SMA",
    description:
      "Explore subject teams, faculty, and the learning support behind every department.",
  })
}
