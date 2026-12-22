"use client"

import { ChatCircleDots } from "@phosphor-icons/react/dist/icons/ChatCircleDots"

import ContactForm from "./ContactForm"
import ContactInfo from "./ContactInfo"

function MainContact() {
  return (
    <section className="mx-auto flex w-full max-w-7xl flex-col gap-7 py-4 md:gap-9 md:py-8">
      <header className="relative overflow-hidden rounded-2xl border border-border/70 bg-card px-6 py-8 shadow-sm md:px-10 md:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-amber-400/10 blur-3xl"
        />
        <div className="relative max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-sm font-medium text-amber-800 dark:text-amber-200">
            <ChatCircleDots aria-hidden="true" className="size-4" />
            Sankat Mochan Academy
          </div>
          <h1 className="font-heading text-3xl leading-tight font-semibold sm:text-4xl md:text-5xl">
            Let&apos;s get your question to the right person.
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            Whether it&apos;s admissions, academics, a campus visit, or a
            technical issue, we&apos;re here to help. Reach the right team
            directly or send us a message and we&apos;ll get back to you.
          </p>
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-8">
        <ContactInfo />
        <ContactForm />
      </div>
    </section>
  )
}

export default MainContact
