import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@workspace/ui/components/card"
import Image from "next/image"



interface AboutCardProps {
  image: string
  name: string
  role: string
  about: string
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function AboutCard({ image, name, role, about }: AboutCardProps) {
  return (
      <Card className="h-full border-border/60 py-4 shadow-sm">
        <CardHeader className="items-center text-center">
          <div className="relative h-52 w-52 overflow-hidden rounded-full border border-border/70 bg-muted">
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center text-3xl font-semibold text-muted-foreground"
            >
              {getInitials(name)}
            </span>
            <Image
              src={image}
              alt={name}
              fill
              sizes="208px"
              className="object-cover"
            />
          </div>
          <CardTitle className="text-xl">{name}</CardTitle>
          <CardDescription className="text-sm leading-6">
            {role}
          </CardDescription>
        </CardHeader>
        <CardContent className="text-center">
          <CardDescription className="leading-6">{about}</CardDescription>
        </CardContent>
      </Card>
  )
}

export default AboutCard
