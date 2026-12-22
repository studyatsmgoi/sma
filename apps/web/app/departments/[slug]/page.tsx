import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import {
  ArrowLeft,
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

import { buttonVariants } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"
import { ComplianceShell } from "@/components/compliance/ComplianceShell"
import ProfileCard from "@/components/profile"
import {
  departments,
  getDepartmentBySlug,
  getFacultyWithRoles,
} from "@/components/departments/departments"
import { createPageMetadata } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }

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

export function generateStaticParams() {
  return departments.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const department = getDepartmentBySlug(slug)
  if (!department) {
    return createPageMetadata({
      title: "Department Not Found",
      description: "The requested department could not be found.",
      path: `/departments/${slug}`,
    })
  }

  return createPageMetadata({
    title: `${department.name} Department`,
    description: department.shortDescription,
    path: `/departments/${slug}`,
  })
}

export default async function DepartmentPage({ params }: Props) {
  const { slug } = await params
  const department = getDepartmentBySlug(slug)
  if (!department) notFound()

  const Icon = iconMap[department.icon]
  const faculty = getFacultyWithRoles(department)

  return (
    <ComplianceShell
      eyebrow="Academic Department"
      title={`${department.name} Department`}
      description={department.overview}
      actions={[
        { href: "/departments", label: "All departments", variant: "default" },
        { href: "/contact", label: "Contact the school", variant: "outline" },
      ]}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-border/70 bg-card shadow-sm">
          <CardContent className="space-y-4 p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-border/60">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <h2 className="font-heading text-lg font-semibold">Focus areas</h2>
            </div>
            <ul className="space-y-2">
              {department.focusAreas.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm leading-6 text-muted-foreground sm:text-base"
                >
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="border-border/70 bg-card shadow-sm">
          <CardContent className="space-y-4 p-5">
            <div className="flex items-center gap-3">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary ring-1 ring-border/60">
                <ChalkboardTeacher className="size-5" aria-hidden="true" />
              </span>
              <h2 className="font-heading text-lg font-semibold">Learning support</h2>
            </div>
            <ul className="space-y-2">
              {department.facilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm leading-6 text-muted-foreground sm:text-base"
                >
                  <span
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <section className="space-y-4 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500">
        <div className="max-w-3xl space-y-2 px-1">
          <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            Our faculty
          </p>
          <h2 className="font-heading text-2xl font-semibold text-balance sm:text-3xl">
            Team behind the {department.name.toLowerCase()} department
          </h2>
          <p className="text-sm leading-6 text-muted-foreground sm:text-base">
            The senior-most faculty member leads the department. For
            subject-specific questions or staff details, please contact the
            school office.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {faculty.map((member) => (
            <ProfileCard
              key={`${department.slug}-${member.name}-${member.designation}`}
              name={member.name}
              designation={
                member.role === "Head of Department"
                  ? `Head of Department · ${member.designation}`
                  : member.designation
              }
              summary={member.subject}
              image={member.image}
              imageAlt={`${member.name}, ${member.designation}`}
              frameClassName="aspect-[4/5]"
              imageClassName="object-contain object-center"
            />
          ))}
        </div>
      </section>

      <div className="px-1">
        <Link
          href="/departments"
          className={buttonVariants({
            variant: "outline",
            className: "rounded-full",
          })}
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to all departments
        </Link>
      </div>
    </ComplianceShell>
  )
}
