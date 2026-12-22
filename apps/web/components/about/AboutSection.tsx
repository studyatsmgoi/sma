import type { ReactNode } from "react"

import AboutHeadingComponent from "./AboutHeadingComponent"

type AboutSectionProps = {
  id: string
  label?: string
  title: string
  description?: string
  children: ReactNode
}

function AboutSection({
  id,
  label,
  title,
  description,
  children,
}: AboutSectionProps) {
  return (
    <section
      id={id}
      className="mx-auto w-full max-w-7xl scroll-mt-20 px-4 py-6 md:px-6 md:py-8"
    >
        <AboutHeadingComponent
          label={label}
          title={title}
          description={description}
        />
      <div className="mt-6">{children}</div>
    </section>
  )
}

export default AboutSection
