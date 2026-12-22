import Link from "next/link"
import {
  ArrowRight,
  Atom,
  Baby,
  BookOpen,
  Books,
  Calculator,
  ChalkboardTeacher,
  CurrencyDollar,
  Desktop,
  Flask,
  Globe,
  Heart,
  Palette,
  SoccerBall,
} from "@phosphor-icons/react/dist/ssr"

import { Card, CardContent } from "@workspace/ui/components/card"
import { ComplianceShell } from "@/components/compliance/ComplianceShell"
import { departments } from "@/components/departments/departments"
import { createPageMetadata } from "@/lib/seo"

export const metadata = createPageMetadata({
  title: "Departments",
  description:
    "Explore the academic and support departments at Sankat Mochan Academy, with subject teams and faculty profiles.",
  path: "/departments",
})

const iconMap = {
  math: Calculator,
  science: Atom,
  flask: Flask,
  book: BookOpen,
  globe: Globe,
  monitor: Desktop,
  palette: Palette,
  sport: SoccerBall,
  child: Baby,
  heart: Heart,
  commerce: CurrencyDollar,
  library: Books,
} as const

export default function DepartmentsPage() {
  return (
    <ComplianceShell
      eyebrow="Academics"
      title="Our departments"
      description="Sankat Mochan Academy offers a balanced academic program supported by dedicated subject teams. Each department focuses on strong fundamentals, caring guidance, and steady student growth."
      actions={[
        { href: "/contact", label: "Contact the school", variant: "default" },
        { href: "/about", label: "About SMA", variant: "outline" },
      ]}
    >
      <section className="space-y-4">
        <div className="max-w-3xl space-y-2 px-1">
          <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            Academic &amp; support teams
          </p>
          <h2 className="font-heading text-2xl font-semibold text-balance sm:text-3xl">
            Learning supported by dedicated faculty
          </h2>
          <p className="text-sm leading-6 text-muted-foreground sm:text-base">
            Select a department to learn about its focus areas, learning support, and faculty.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {departments.map((department) => {
            const Icon = iconMap[department.icon]
            return (
              <Link
                key={department.slug}
                href={`/departments/${department.slug}`}
                className="group block focus-visible:outline-none"
              >
                <Card className="h-full border-border/70 bg-card transition-all duration-200 group-hover:-translate-y-0.5 group-hover:shadow-sm group-focus-visible:ring-2 group-focus-visible:ring-ring group-focus-visible:ring-offset-2 motion-safe:animate-in motion-safe:fade-in">
                  <CardContent className="flex h-full flex-col gap-4 p-5">
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-border/60">
                        <Icon className="size-5" aria-hidden="true" />
                      </span>
                      <ArrowRight
                        className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-heading text-lg font-semibold text-foreground">
                        {department.name}
                      </h3>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {department.shortDescription}
                      </p>
                    </div>
                    <p className="mt-auto pt-1 text-sm font-medium text-primary">
                      View department
                    </p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="rounded-2xl border border-border/70 bg-muted/30 p-6 shadow-sm">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-background text-foreground ring-1 ring-border/60">
            <ChalkboardTeacher className="size-5" aria-hidden="true" />
          </span>
          <div className="space-y-2">
            <h2 className="font-heading text-lg font-semibold text-foreground">
              A supportive learning approach
            </h2>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
              Our teachers work together across departments to help students
              build knowledge, confidence, and good learning habits. For
              subject-specific questions or admission guidance, our school
              office will be happy to assist.
            </p>
          </div>
        </div>
      </section>
    </ComplianceShell>
  )
}
