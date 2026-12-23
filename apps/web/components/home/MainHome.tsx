import Image from "next/image"
import Link from "next/link"
import {
  ArrowRight,
  BookOpen,
  Buildings,
  ChalkboardTeacher,
  ShieldCheck,
  Sparkle,
  UsersThree,
} from "@phosphor-icons/react/dist/ssr"

import { buttonVariants } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"

const highlights = [
  {
    title: "Strong academics",
    description:
      "A structured learning environment that builds clarity, confidence, and strong fundamentals.",
    icon: BookOpen,
  },
  {
    title: "Values & discipline",
    description:
      "A school culture that nurtures respect, responsibility, and character in everyday life.",
    icon: ShieldCheck,
  },
  {
    title: "Supportive community",
    description:
      "Teachers, parents, and students work together to help every child feel seen and supported.",
    icon: UsersThree,
  },
] as const

const campusPhotos = [
  {
    src: "/photos/IMG-20261220-WA0039.jpg",
    alt: "Students gathered on the school campus",
    className: "sm:col-span-2 sm:row-span-2 min-h-[18rem] sm:min-h-[28rem]",
  },
  {
    src: "/photos/IMG-20261220-WA0018.jpg",
    alt: "Students during a school activity",
    className: "min-h-[12rem]",
  },
  {
    src: "/photos/IMG-20261220-WA0057.jpg",
    alt: "School campus life at Sankat Mochan Academy",
    className: "min-h-[12rem]",
  },
] as const

const leadershipNotes = [
  {
    name: "Mr. Surendra Pratap Singh",
    role: "Director & Founder",
    image: "/management/director.jpg",
    quote:
      "We want every child to dream bigger, learn with purpose, and grow into a confident human being.",
  },
  {
    name: "Mrs. Aruna Singh",
    role: "President",
    image: "/management/president.jpg",
    quote:
      "Education is a journey of steady effortâ€”when students learn with sincerity, success follows with confidence.",
  }, {
    name: "Mr. Rahul Maurya",
    role: "Manager",
    image: "/management/manager.jpg",
    quote:
      "A strong school is built through partnershipâ€”when families and educators work together, children flourish.",
  },
  {
    name: "Mrs. Jyoti Singh",
    role: "Principal",
    image: "/management/principal.jpg",
    quote:
      "When learning is structured and caring, students gain not only knowledge but also the confidence to use it well.",
  },

] as const

const quickLinks = [
  { href: "/about", label: "About the school", icon: Buildings },
  { href: "/gallery", label: "Photo gallery", icon: Sparkle },
  { href: "/mandatory-public-disclosure", label: "Public disclosure", icon: ChalkboardTeacher },
  { href: "/contact", label: "Contact & visit", icon: ArrowRight },
] as const

export default function MainHome() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 py-4 md:gap-8 md:py-8">
      {/* Hero */}
      <section className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500">
        <div className="grid gap-6 p-6 md:p-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:p-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-sm font-medium text-amber-800 dark:text-amber-200">
              <Sparkle className="size-4" aria-hidden="true" />
              Sankat Mochan Academy
            </div>

            <div className="space-y-4">
              <p className="text-sm font-medium text-muted-foreground">
                Kariya Bajhana, Kurebhar, Sultanpur, Uttar Pradesh
              </p>
              <h1 className="max-w-3xl font-heading text-3xl leading-tight font-semibold text-balance sm:text-4xl md:text-5xl">
                Nurturing young minds with knowledge, values, and confidence.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                At Sankat Mochan Academy, we believe every child deserves a
                caring place to learn, grow, and discover their potential. We
                combine strong academics with character-building guidance for a
                complete education.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className={buttonVariants({
                  size: "lg",
                  className: "rounded-full",
                })}
              >
                Enquire / Visit
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "rounded-full",
                })}
              >
                Learn about SMA
              </Link>
            </div>

            <p className="text-sm leading-6 text-muted-foreground">
              <span className="font-medium text-foreground">Our motto:</span>{" "}
              &ldquo;Success will come to you if you come to us.&rdquo;
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative min-h-72 overflow-hidden rounded-xl border border-border/70 bg-muted sm:row-span-2 sm:min-h-full">
              <Image
                src="/photos/IMG-20261220-WA0042.jpg"
                alt="Students at Sankat Mochan Academy"
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 45vw, 35vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent p-5 text-white">
                <p className="text-xs font-semibold tracking-[0.18em] text-white/75 uppercase">
                  Life at SMA
                </p>
                <p className="mt-2 max-w-xs text-base leading-6 font-medium text-balance">
                  A place where learning feels purposeful and every day matters.
                </p>
              </div>
            </div>
            <div className="relative min-h-40 overflow-hidden rounded-xl border border-border/70 bg-muted">
              <Image
                src="/photos/IMG-20261220-WA0016.jpg"
                alt="School activities at Sankat Mochan Academy"
                fill
                sizes="(max-width: 640px) 100vw, 25vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
            <div className="flex flex-col justify-between rounded-xl border border-sky-500/15 bg-sky-500/[0.06] p-5">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-sky-500/20 bg-background/80 px-3 py-1 text-xs font-semibold tracking-[0.16em] uppercase">
                <UsersThree className="size-3.5" aria-hidden="true" />
                A caring community
              </div>
              <p className="mt-4 text-sm leading-6 text-foreground sm:text-base">
                We partner with families to support each child&apos;s growthâ€”
                in the classroom and beyond.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="grid gap-4 md:grid-cols-3">
        {highlights.map(({ title, description, icon: Icon }) => (
          <Card key={title} className="h-full border-border/70 bg-card">
            <CardContent className="flex h-full flex-col gap-3 p-5">
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-muted text-foreground ring-1 ring-border/60">
                <Icon className="size-5" aria-hidden="true" weight="duotone" />
              </div>
              <div className="space-y-2">
                <h2 className="font-heading text-lg font-semibold">{title}</h2>
                <p className="text-sm leading-6 text-muted-foreground sm:text-base">
                  {description}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* About + photo */}
      <section className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <div className="space-y-4 px-1">
          <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            Welcome to SMA
          </p>
          <h2 className="font-heading text-2xl leading-tight font-semibold text-balance sm:text-3xl">
            A place to learn, grow, and belong
          </h2>
          <p className="text-base leading-7 text-muted-foreground">
            Sankat Mochan Academy is committed to giving students a strong
            academic foundation and the values they need for life. We focus on
            clear learning, good habits, and a supportive environment where
            children feel encouraged to do their best.
          </p>
          <p className="text-base leading-7 text-muted-foreground">
            From the classroom to co-curricular activities, we help students
            build confidence, curiosity, and characterâ€”so they are ready for
            the opportunities ahead.
          </p>
          <div className="pt-2">
            <Link
              href="/about"
              className={buttonVariants({
                variant: "outline",
                className: "rounded-full",
              })}
            >
              Read more about us
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {campusPhotos.map((photo) => (
            <div
              key={photo.src}
              className={`group relative overflow-hidden rounded-xl border border-border/70 bg-muted ${photo.className}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Leadership messages */}
      <section className="space-y-5">
        <div className="max-w-3xl space-y-3 px-1">
          <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            From our leadership
          </p>
          <h2 className="font-heading text-2xl leading-tight font-semibold text-balance sm:text-3xl">
            Guiding every child with care and purpose
          </h2>
          <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
            Our leadership team is committed to building a school where students
            feel supported, challenged, and inspired to grow.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {leadershipNotes.map((person) => (
            <Card key={person.name} className="h-full border-border/70 bg-card transition-shadow duration-200 hover:shadow-sm">
              <CardContent className="flex h-full flex-col gap-4 p-5">
                <div className="flex items-center gap-4">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-full border border-border/70 bg-muted">
                    <Image
                      src={person.image}
                      alt={`${person.name}, ${person.role}`}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-medium text-foreground">{person.name}</p>
                    <p className="text-sm text-muted-foreground">{person.role}</p>
                  </div>
                </div>
                <blockquote className="text-sm leading-6 text-muted-foreground sm:text-base">
                  &ldquo;{person.quote}&rdquo;
                </blockquote>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Gallery preview */}
      <section className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-2 motion-safe:duration-500">
        <div className="flex flex-col gap-4 border-b border-border/70 p-6 sm:flex-row sm:items-end sm:justify-between md:p-8">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
              Campus life
            </p>
            <h2 className="font-heading text-2xl leading-tight font-semibold text-balance sm:text-3xl">
              Moments that make SMA feel like home
            </h2>
            <p className="text-sm leading-6 text-muted-foreground sm:text-base">
              A glimpse of our students, activities, and everyday school life.
            </p>
          </div>
          <Link
            href="/gallery"
            className={buttonVariants({
              variant: "outline",
              className: "shrink-0 rounded-full",
            })}
          >
            View full gallery
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-4 md:p-6">
          {[
            { src: "/photos/IMG-20261220-WA0055.jpg", alt: "Students during a school event at SMA" },
            { src: "/photos/IMG-20261220-WA0066.jpg", alt: "Campus gathering at Sankat Mochan Academy" },
            { src: "/photos/IMG-20261220-WA0070.jpg", alt: "Students participating in a school activity" },
            { src: "/photos/IMG-20261220-WA0080.jpg", alt: "School campus life at Sankat Mochan Academy" },
          ].map((photo) => (
            <div
              key={photo.src}
              className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-border/70 bg-muted"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Quick links / CTA */}
      <section className="rounded-2xl border border-border/70 bg-muted/30 p-6 md:p-8">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div className="space-y-3">
            <h2 className="font-heading text-2xl font-semibold sm:text-3xl">
              Come visit Sankat Mochan Academy
            </h2>
            <p className="max-w-xl text-base leading-7 text-muted-foreground">
              Have a question about admissions or school life? We&apos;d be glad
              to help. Reach out to the right team or plan a visit to our campus.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/contact"
                className={buttonVariants({
                  size: "lg",
                  className: "rounded-full",
                })}
              >
                Contact us
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <a
                href="tel:8880711168"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "rounded-full",
                })}
              >
                Call 8880711168
              </a>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {quickLinks.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="group flex items-center gap-3 rounded-xl border border-border/70 bg-background px-4 py-4 transition-colors hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <Icon className="size-4" aria-hidden="true" weight="duotone" />
                </span>
                <span className="min-w-0 flex-1 text-sm font-medium text-foreground">
                  {label}
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

