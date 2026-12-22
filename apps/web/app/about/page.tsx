import MainAbout from "@/components/about/MainAbout"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Learn about Sankat Mochan Academy, our mission, campus culture, and the leadership guiding student growth and academic excellence.",
  path: "/about",
})

function Page() {
  return <MainAbout />
}

export default Page
