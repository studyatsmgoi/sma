"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Separator } from "@workspace/ui/components/separator"
import { Button, buttonVariants } from "@workspace/ui/components/button"
import ModeToggle from "../appearance/mode-toggle"
import { FileTextIcon } from "@phosphor-icons/react/dist/icons/FileText"
import { cn } from "@workspace/ui/lib/utils"
import { TextAlignJustifyIcon, XIcon } from "@phosphor-icons/react"

interface HeaderProps {
  logo: string
  fullName: string
  shortName: string
  slogan: string
  navLinks: { title: string; path: string }[]
}

function isActiveLink(pathname: string, href: string) {
  if (href === "/") {
    return pathname === href
  }

  return pathname === href || pathname.startsWith(`${href}/`)
}

function Header({ logo, fullName, shortName, slogan, navLinks }: HeaderProps) {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 768px)")

    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setIsMenuOpen(false)
    }

    desktopQuery.addEventListener("change", closeOnDesktop)
    return () => desktopQuery.removeEventListener("change", closeOnDesktop)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isMenuOpen])

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="mx-auto flex h-14 w-full max-w-7xl items-center gap-4 px-4 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-3"
          title={`${shortName} home`}
          onClick={() => setIsMenuOpen(false)}
        >
          <Image
            src={logo}
            alt={`${shortName} logo`}
            width={32}
            height={32}
            className="shrink-0 object-contain"
            priority
          />
          <div className="flex flex-col leading-none">
            <span className="font-semibold lg:hidden">{shortName}</span>
            <span className="hidden font-semibold lg:block">{fullName}</span>
            <span className="hidden text-xs text-muted-foreground lg:block">
              {slogan}
            </span>
          </div>
        </Link>

        <nav aria-label="Primary navigation" className="ml-auto hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const active = isActiveLink(pathname, link.path)

            return (
              <Link
                key={link.title}
                href={link.path}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-medium underline-offset-4 transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none",
                  active
                    ? "text-primary underline decoration-2"
                    : "text-muted-foreground hover:underline"
                )}
              >
                {link.title}
              </Link>
            )
          })}
          <Link
            href="/mandatory-public-disclosure"
            aria-current={
              isActiveLink(pathname, "/mandatory-public-disclosure")
                ? "page"
                : undefined
            }
            className={cn(
              buttonVariants({ size: "sm", className: "ml-2 rounded-full" })
            )}
          >
            Mandatory Public Disclosure
            <FileTextIcon  weight="duotone" aria-hidden="true" />
          </Link>
          <div className="ml-2">
            <ModeToggle />
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-2 md:hidden">
          <ModeToggle />
          <Button
            ref={menuButtonRef}
            type="button"
            variant="outline"
            size="icon"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              isMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <XIcon weight="duotone"  aria-hidden="true" />
            ) : (
              <TextAlignJustifyIcon weight="duotone"  aria-hidden="true" />
            )}
          </Button>
        </div>
      </div>

      {isMenuOpen ? (
        <div id="mobile-navigation" className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t md:hidden">
          <nav aria-label="Primary navigation" className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4">
            <div className="flex items-center gap-3">
              <Image
                src={logo}
                alt=""
                width={40}
                height={40}
                aria-hidden="true"
                className="shrink-0 object-contain"
              />
              <div className="flex flex-col">
                <span className="font-semibold">{shortName}</span>
                <span className="text-xs text-muted-foreground">{slogan}</span>
              </div>
            </div>

            <Separator />

            <div className="flex flex-col gap-2">
              <Link
                href="/mandatory-public-disclosure"
                aria-current={
                  isActiveLink(pathname, "/mandatory-public-disclosure")
                    ? "page"
                    : undefined
                }
                onClick={() => setIsMenuOpen(false)}
                className={cn(
                  buttonVariants({
                    className: "w-full justify-start rounded-full",
                  })
                )}
              >
                Mandatory Public Disclosure
              </Link>
              {navLinks.map((link) => {
                const active = isActiveLink(pathname, link.path)

                return (
                  <Link
                    key={link.title}
                    href={link.path}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setIsMenuOpen(false)}
                    className={cn(
                      buttonVariants({
                        variant: active ? "secondary" : "ghost",
                        className: "w-full justify-start",
                      })
                    )}
                  >
                    {link.title}
                  </Link>
                )
              })}
            </div>

            <Separator />

            <p className="text-xs text-muted-foreground">
              &copy; {new Date().getFullYear()} {shortName}
            </p>
          </nav>
        </div>
      ) : null}
    </header>
  )
}

export default Header
