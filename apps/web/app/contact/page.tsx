import MainContact from "@/components/contact/MainContact"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "Contact",
  description:
    "Contact Sankat Mochan Academy for admissions, academics, campus visits, or support. Reach the right team by phone, email, or message form.",
  path: "/contact",
})

function Page() {
  return <MainContact />
}

export default Page
