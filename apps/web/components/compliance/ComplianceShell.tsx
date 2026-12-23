import Link from "next/link"
import {
  ArrowUpRightIcon,
  CheckCircleIcon,
  FileText,
  WarningCircleIcon,
} from "@phosphor-icons/react/ssr"


import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { buttonVariants } from "@workspace/ui/components/button"
import { cn } from "@workspace/ui/lib/utils"

type ActionLink = {
  href: string
  label: string
  external?: boolean
  variant?: "default" | "outline"
}

type DetailItem = {
  label: string
  value: string
}

type ResourceItem = {
  title: string
  description: string
  href?: string
  status?: "available" | "pending"
  meta?: string
  external?: boolean
}

type PolicySubsection = {
  title: string
  paragraphs: string[]
}

type PolicyLink = {
  href: string
  label: string
}

export type PolicySection = {
  title: string
  paragraphs: string[]
  bulletItems?: string[]
  numberedItems?: string[]
  subsections?: PolicySubsection[]
  legalReferences?: string[]
  relatedLinks?: PolicyLink[]
}

function StatusPill({
  status = "available",
}: {
  status?: "available" | "pending"
}) {
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold tracking-[0.14em] uppercase",
        status === "available"
          ? "bg-emerald-500/12 text-emerald-700 ring-1 ring-emerald-500/20 dark:text-emerald-300"
          : "bg-amber-500/12 text-amber-700 ring-1 ring-amber-500/20 dark:text-amber-300"
      )}
    >
      {status === "available" ? (
        <CheckCircleIcon
          weight="duotone"
          className="size-3.5"
          aria-hidden="true"
        />
      ) : (
        <WarningCircleIcon
          weight="duotone"
          className="size-3.5"
          aria-hidden="true"
        />
      )}
      {status === "available" ? "Linked" : "Pending"}
    </span>
  )
}

function ComplianceShell({
  eyebrow,
  title,
  description,
  actions = [],
  children,
}: {
  eyebrow: string
  title: string
  description: string
  actions?: ActionLink[]
  children: React.ReactNode
}) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 py-4 md:gap-8 md:py-8">
      <section className="relative overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500">
        <div className="pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-amber-400/10 blur-3xl" aria-hidden="true" />
        <div className="relative grid gap-6 px-6 py-8 md:px-8 md:py-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="space-y-5">
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-sm font-medium text-amber-800 dark:text-amber-200">
              <FileText weight="duotone" className="size-4" aria-hidden="true" />
              {eyebrow}
            </div>
            <div className="space-y-4">
              <h1 className="max-w-4xl font-heading text-3xl leading-tight font-semibold text-balance sm:text-4xl md:text-5xl">
                {title}
              </h1>
              <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base sm:leading-8">
                {description}
              </p>
            </div>
          </div>

          {actions.length > 0 ? (
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:justify-end">
              {actions.map((action) => {
                const className = buttonVariants({
                  variant: action.variant ?? "outline",
                  className:
                    "h-auto min-h-10 w-full justify-center gap-2 whitespace-normal rounded-full px-5 py-2.5 sm:w-auto lg:w-full lg:max-w-xs",
                })
                const content = (
                  <>
                    <span className="flex-1 text-center">{action.label}</span>
                    <ArrowUpRightIcon weight="duotone" className="size-4 shrink-0" aria-hidden="true" />
                  </>
                )

                return action.external ? (
                  <a
                    key={`${action.href}-${action.label}`}
                    href={action.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className={className}
                  >
                    {content}
                  </a>
                ) : (
                  <Link
                    key={`${action.href}-${action.label}`}
                    href={action.href}
                    className={className}
                  >
                    {content}
                  </Link>
                )
              })}
            </div>
          ) : null}
        </div>
      </section>

      {children}
    </div>
  )
}

function DetailGrid({
  title,
  description,
  items,
}: {
  title: string
  description?: string
  items: DetailItem[]
}) {
  return (
    <Card className="border border-border/70 bg-card shadow-sm">
      <CardHeader>
        <CardTitle className="font-heading text-xl sm:text-2xl">{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.label}
              className="rounded-3xl border border-border/60 bg-muted/35 p-4"
            >
              <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                {item.label}
              </p>
              <p className="mt-3 text-sm leading-7 whitespace-pre-line text-foreground sm:text-base">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function ResourceGrid({
  title,
  description,
  items,
}: {
  title: string
  description?: string
  items: ResourceItem[]
}) {
  return (
    <Card className="border border-border/70 bg-card shadow-sm">
      <CardHeader>
        <CardTitle className="font-heading text-xl sm:text-2xl">{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex h-full flex-col justify-between rounded-3xl border border-border/60 bg-muted/35 p-5"
            >
              <div className="space-y-4">
                <StatusPill status={item.status} />
                <div className="space-y-2">
                  <h2 className="text-base font-semibold sm:text-lg">
                    {item.title}
                  </h2>
                  <p className="text-sm leading-7 text-muted-foreground">
                    {item.description}
                  </p>
                </div>
                {item.meta ? (
                  <p className="text-xs leading-6 text-muted-foreground">
                    {item.meta}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                {item.href ? (
                  item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={buttonVariants({
                        className: "w-full rounded-full",
                      })}
                    >
                      Open Resource
                      <ArrowUpRightIcon
                        weight="duotone"
                        data-icon="inline-end"
                        aria-hidden="true"
                      />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className={buttonVariants({
                        className: "w-full rounded-full",
                      })}
                    >
                      Open Resource
                      <ArrowUpRightIcon
                        weight="duotone"
                        data-icon="inline-end"
                        aria-hidden="true"
                      />
                    </Link>
                  )
                ) : (
                  <div className="rounded-full border border-dashed border-border px-4 py-2 text-center text-sm text-muted-foreground">
                    Upload document link here
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function PolicySections({
  title,
  description,
  sections,
}: {
  title: string
  description?: string
  sections: PolicySection[]
}) {
  return (
    <div className="space-y-4 md:space-y-5">
      <header className="max-w-3xl space-y-2 px-1">
        <h2 className="font-heading text-xl font-semibold sm:text-2xl">
          {title}
        </h2>
        {description ? (
          <p className="text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>
        ) : null}
      </header>

      <div className="space-y-4 md:space-y-5">
        {sections.map((section) => (
          <Card
            key={section.title}
            className="border border-border/60 bg-background/90 shadow-[0_28px_70px_-48px_rgba(15,23,42,0.5)]"
          >
            <CardHeader>
              <CardTitle className="text-lg font-semibold sm:text-xl">
                <h3>{section.title}</h3>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="space-y-4">
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={`${section.title}-${index}`}
                    className="text-sm leading-7 text-muted-foreground sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              {section.subsections?.map((subsection) => (
                <section key={subsection.title} className="space-y-2">
                  <h4 className="text-sm font-semibold text-foreground sm:text-base">
                    {subsection.title}
                  </h4>
                  {subsection.paragraphs.map((paragraph, index) => (
                    <p
                      key={`${subsection.title}-${index}`}
                      className="text-sm leading-7 text-muted-foreground sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}

              {section.bulletItems ? (
                <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-muted-foreground marker:text-foreground sm:text-base">
                  {section.bulletItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}

              {section.numberedItems ? (
                <ol className="list-decimal space-y-2 pl-5 text-sm leading-7 text-muted-foreground marker:font-semibold marker:text-foreground sm:text-base">
                  {section.numberedItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ol>
              ) : null}

              {section.legalReferences ? (
                <div className="space-y-2 border-t border-border/60 pt-4">
                  <h4 className="text-sm font-semibold text-foreground">
                    Governing references
                  </h4>
                  <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted-foreground marker:text-foreground">
                    {section.legalReferences.map((reference) => (
                      <li key={reference}>{reference}</li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {section.relatedLinks?.length ? (
                <nav aria-label="Related policies" className="space-y-2">
                  <h4 className="text-sm font-semibold text-foreground">
                    Related policies
                  </h4>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2">
                    {section.relatedLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm font-medium text-primary underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </nav>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

export { ComplianceShell, DetailGrid, PolicySections, ResourceGrid, StatusPill }
