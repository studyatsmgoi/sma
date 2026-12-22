import Link from "next/link"
import {
  ArrowUpRightIcon,
  FilePdf,
  FileText,
  Paperclip,
} from "@phosphor-icons/react/ssr"

import { buttonVariants } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import type { DocumentAttachment } from "./documents"

function AttachmentIcon({ format }: { format?: string }) {
  if (format?.toLowerCase().includes("pdf")) {
    return <FilePdf weight="duotone" className="size-5" aria-hidden="true" />
  }
  return <FileText weight="duotone" className="size-5" aria-hidden="true" />
}

export function DocumentAttachments({
  title = "Document attachment",
  description = "Open or download the published copy of this document.",
  attachments,
  emptyMessage = "The attachment link will be published here by the school office.",
}: {
  title?: string
  description?: string
  attachments: DocumentAttachment[]
  emptyMessage?: string
}) {
  return (
    <Card className="border border-border/70 bg-card shadow-sm">
      <CardHeader>
        <CardTitle className="font-heading text-xl sm:text-2xl">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        {attachments.length === 0 ? (
          <div className="flex flex-col items-start gap-3 rounded-3xl border border-dashed border-border bg-muted/35 p-5 sm:flex-row sm:items-center">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background text-muted-foreground ring-1 ring-border/60">
              <Paperclip weight="duotone" className="size-5" aria-hidden="true" />
            </span>
            <p className="text-sm leading-7 text-muted-foreground">{emptyMessage}</p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {attachments.map((attachment) => {
              const className = buttonVariants({
                variant: "outline",
                className: "w-full rounded-full",
              })
              const content = (
                <>
                  <span className="flex-1 text-center">Open document</span>
                  <ArrowUpRightIcon
                    weight="duotone"
                    className="size-4 shrink-0"
                    aria-hidden="true"
                  />
                </>
              )

              return (
                <div
                  key={`${attachment.label}-${attachment.href}`}
                  className="flex h-full flex-col justify-between gap-4 rounded-3xl border border-border/60 bg-muted/35 p-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-background text-primary ring-1 ring-border/60">
                      <AttachmentIcon format={attachment.format} />
                    </span>
                    <div className="min-w-0 space-y-1">
                      <h3 className="text-base font-semibold text-foreground">
                        {attachment.label}
                      </h3>
                      {attachment.format ? (
                        <p className="text-xs font-semibold tracking-[0.14em] text-muted-foreground uppercase">
                          {attachment.format}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  {attachment.external ? (
                    <a
                      href={attachment.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className={className}
                    >
                      {content}
                    </a>
                  ) : (
                    <Link href={attachment.href} className={className}>
                      {content}
                    </Link>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
