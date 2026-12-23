import MainHome from "@/components/home/MainHome"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "Home",
  description:
    "Sankat Mochan Academy in Kariya Bajhana, Kurebhar, Sultanpur offers a caring learning environment focused on academic excellence, values, and all-round student growth.",
  path: "/",
})

export default function Page() {
  return <MainHome />
}
