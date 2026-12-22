import Image from "next/image"
import Link from "next/link"
import { EnvelopeSimple, MapPin, Phone } from "@phosphor-icons/react/dist/ssr"

const siteLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/departments", label: "Departments" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
] as const

const legalLinks = [
  { href: "/legal", label: "Legal & Policies" },
  { href: "/mandatory-public-disclosure", label: "Mandatory Public Disclosure" },
  { href: "/legal/privacy-policy", label: "Privacy Policy" },
  { href: "/legal/terms-and-conditions", label: "Terms & Conditions" },
] as const

function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 md:py-10">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.4fr)]">
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Sankat Mochan Academy logo"
                width={44}
                height={44}
                className="shrink-0 object-contain"
              />
              <div className="space-y-1">
                <p className="font-heading text-lg font-semibold">
                  Sankat Mochan Academy
                </p>
                <p className="text-sm text-muted-foreground">
                  Success will come to you if you come to us.
                </p>
              </div>
            </div>

            <p className="max-w-xl text-sm leading-6 text-muted-foreground">
              A caring school community focused on strong academics, good
              values, and the all-round growth of every child.
            </p>

            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <span>Kariya Bajhna, Sultanpur, Uttar Pradesh</span>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  <a href="tel:+919198634977" className="hover:text-foreground transition-colors">+91 91986 34977</a>
                  <a href="tel:+918960788977" className="hover:text-foreground transition-colors">+91 89607 88977</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <EnvelopeSimple className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                <a href="mailto:manager@sankatmochanacademy.com" className="break-all hover:text-foreground transition-colors">
                  manager@sankatmochanacademy.com
                </a>
              </div>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="space-y-3">
              <p className="text-sm font-semibold tracking-[0.14em] text-foreground uppercase">
                Quick links
              </p>
              <ul className="flex flex-col gap-2">
                {siteLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-sm font-semibold tracking-[0.14em] text-foreground uppercase">
                Policies &amp; disclosure
              </p>
              <ul className="flex flex-col gap-2">
                {legalLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-border/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Sankat Mochan Academy. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Kariya Bajhna, Sultanpur, Uttar Pradesh
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer