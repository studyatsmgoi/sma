import { createSocialImage, ogSize } from "@/lib/og"

export const alt = "Gallery of Sankat Mochan Academy"
export const size = ogSize
export const contentType = "image/png"

export default async function Image() {
  return createSocialImage({
    eyebrow: "Campus Life",
    title: "Life at Sankat Mochan Academy",
    description:
      "A glimpse of our campus, students, activities, and everyday school moments.",
  })
}
