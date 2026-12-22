import MainGallery from "@/components/gallery/MainGallery"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "Gallery",
  description:
    "Explore photos of campus life, student activities, and everyday moments at Sankat Mochan Academy.",
  path: "/gallery",
})

export default function Page() {
  return <MainGallery />
}
