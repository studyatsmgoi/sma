import Link from "next/link"
import { FilePdf } from "@phosphor-icons/react/dist/ssr"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"

export function DocumentPdfPreview({
  src,
  title,
}: {
  src: string
  title: string
}) {
  return (
    <Card className="border border-border/70 bg-card shadow-sm">
      <CardHeader>
        <CardTitle className="font-heading text-xl sm:text-2xl">
          Official uploaded record
        </CardTitle>
        <CardDescription>
          The original PDF published by the school is displayed below for direct
          viewing.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="overflow-hidden rounded-3xl border border-border/60 bg-muted/35">
          <iframe
            src={src}
            title={`${title} - official PDF`}
            loading="lazy"
            className="h-[70vh] min-h-[480px] w-full"
          >
            <p className="p-5 text-sm text-muted-foreground">
              Your browser does not support embedded PDFs.{" "}
              <Link
                href={src}
                className="inline-flex items-center gap-1 font-medium text-primary underline underline-offset-4"
              >
                <FilePdf weight="duotone" className="size-4" aria-hidden="true" />
                Open {title}
              </Link>
            </p>
          </iframe>
        </div>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4"
        >
          <FilePdf weight="duotone" className="size-4" aria-hidden="true" />
          Open {title} in a new tab
        </a>
      </CardContent>
    </Card>
  )
}
