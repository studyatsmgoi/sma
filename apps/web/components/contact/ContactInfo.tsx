"use client"

import { ArrowSquareOut } from "@phosphor-icons/react/dist/icons/ArrowSquareOut"
import { EnvelopeSimple } from "@phosphor-icons/react/dist/icons/EnvelopeSimple"
import { MapPin } from "@phosphor-icons/react/dist/icons/MapPin"
import { Phone } from "@phosphor-icons/react/dist/icons/Phone"

import { buttonVariants } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@workspace/ui/components/card"

const phoneContacts = [
  {
    title: "Mobile Number",
    value: "8880711168",
    href: "tel:8880711168",
  },
  {
    title: "Mobile Number",
    value: "7007959556",
    href: "tel:7007959556",
  },
] as const

const emailContacts = [
  {
    title: "School",
    email: "sankatmochanacademy780@gmail.com",
  },
] as const

const campusMapUrl = "https://maps.app.goo.gl/DyHbWwPVJ4AettWbA"

function ContactInfo() {
  return (
    <Card className="h-full border-border/70 bg-card">
      <CardHeader className="gap-3">
        <p className="text-sm font-medium text-primary">Reach us directly</p>
        <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
          Contact the right person
        </h2>
        <CardDescription className="max-w-prose leading-6">
          Call or email the school directly. Every contact below is clickable.
        </CardDescription>
      </CardHeader>

      <CardContent className="gap-7">
        <section aria-labelledby="contact-phone-heading" className="space-y-3">
          <h3
            id="contact-phone-heading"
            className="text-sm font-semibold text-foreground"
          >
            Call the school
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {phoneContacts.map(({ title, value, href }) => (
              <a
                key={value}
                href={href}
                aria-label={`Call ${title} at ${value}`}
                className="group flex min-h-20 items-start gap-3 rounded-xl border border-border/70 bg-background px-4 py-3 transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Phone aria-hidden="true" className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-medium tracking-wide text-muted-foreground uppercase">
                    {title}
                  </span>
                  <span className="mt-1 block font-medium text-foreground group-hover:text-primary">
                    {value}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <section aria-labelledby="contact-email-heading" className="space-y-3">
          <h3
            id="contact-email-heading"
            className="text-sm font-semibold text-foreground"
          >
            Email the school
          </h3>
          <ul className="divide-y divide-border/70 rounded-xl border border-border/70 bg-background px-4">
            {emailContacts.map(({ title, email }) => (
              <li key={email}>
                <a
                  href={`mailto:${email}`}
                  aria-label={`Email ${title} at ${email}`}
                  className="group flex min-h-16 items-start gap-3 py-3.5 focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
                >
                  <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <EnvelopeSimple aria-hidden="true" className="size-4" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-medium text-foreground">
                      {title}
                    </span>
                    <span className="mt-0.5 block break-all text-sm text-primary underline-offset-4 group-hover:underline">
                      {email}
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-4 border-t border-border/70 pt-5">
          <div className="flex flex-col gap-4 rounded-xl border border-border/70 bg-muted/40 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-start gap-3">
              <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin aria-hidden="true" className="size-4" />
              </span>
              <div className="min-w-0">
                <h3 className="font-medium text-foreground">Visit our campus</h3>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">
                  Kariya Bajhana, Kurebhar, Sultanpur, Uttar Pradesh
                </p>
              </div>
            </div>
            <a
              href={campusMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open Sankat Mochan Academy in Google Maps"
              className={buttonVariants({
                size: "lg",
                className: "min-h-11 shrink-0 gap-2 sm:w-auto",
              })}
            >
              <MapPin aria-hidden="true" />
              Open in Google Maps
              <ArrowSquareOut aria-hidden="true" />
            </a>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default ContactInfo
