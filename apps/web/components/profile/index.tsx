import Image from "next/image"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@workspace/ui/components/card"

export type ProfileDisclosure = {
  label: string
  value: string
}

export type ProfileCardProps = {
  name: string
  designation: string
  summary: string
  image?: string
  imageAlt?: string
  publicDisclosure?: readonly ProfileDisclosure[]
  frameClassName?: string
  imageClassName?: string
}

function ProfileCard({
  name,
  designation,
  summary,
  image = "/profile-placeholder.svg",
  imageAlt = "",
  publicDisclosure = [],
  frameClassName = "aspect-[4/3]",
  imageClassName = "object-cover",
}: ProfileCardProps) {
  return (
    <article className="h-full">
      <Card className="h-full gap-0 border border-border/60 bg-card py-0 shadow-sm">
        <div
          className={`relative mx-3 mt-3 overflow-hidden rounded-lg bg-muted ${frameClassName}`}
        >
          <Image
            src={image}
            alt={imageAlt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={imageClassName}
          />
        </div>
        <CardHeader className="gap-2 px-4 pt-4 pb-3">
          <div className="space-y-1">
            <p className="text-sm font-medium text-primary">{designation}</p>
            <h3 className="font-heading text-lg font-semibold text-card-foreground">
              {name}
            </h3>
          </div>
          <CardDescription className="text-sm leading-6">
            {summary}
          </CardDescription>
        </CardHeader>
        {publicDisclosure.length > 0 ? (
          <CardContent className="px-4 pt-0 pb-4">
            <dl className="grid gap-2 border-t border-border/70 pt-3">
              {publicDisclosure.map(({ label, value }) => (
                <div
                  key={`${label}-${value}`}
                  className="grid grid-cols-[minmax(0,7rem)_minmax(0,1fr)] gap-3 text-sm"
                >
                  <dt className="font-medium text-muted-foreground">{label}</dt>
                  <dd className="text-card-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </CardContent>
        ) : null}
      </Card>
    </article>
  )
}

export default ProfileCard