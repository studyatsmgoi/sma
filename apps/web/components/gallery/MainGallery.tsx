import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Images } from "@phosphor-icons/react/dist/ssr"

import { buttonVariants } from "@workspace/ui/components/button"

const galleryImages = [
  { src: "/photos/IMG-20261220-WA0039.jpg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261220-WA0057.jpg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0042.jpg", alt: "Students at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0026.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261220-WA0018.jpg", alt: "School assembly and activities" },
  { src: "/photos/IMG-20261220-WA0016.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261220-WA0010.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261220-WA0020.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261220-WA0030.jpg", alt: "School celebration at SMA" },
  { src: "/photos/IMG-20261220-WA0032.jpg", alt: "Students at a school function" },
  { src: "/photos/IMG-20261220-WA0033.jpg", alt: "Campus event at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0035.jpg", alt: "Students enjoying a school program" },
  { src: "/photos/IMG-20261220-WA0040.jpg", alt: "A school gathering at SMA" },
  { src: "/photos/IMG-20261220-WA0048.jpg", alt: "Students during a campus celebration" },
  { src: "/photos/IMG-20261220-WA0050.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261220-WA0051.jpg", alt: "School activity at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0055.jpg", alt: "Students at a school event" },
  { src: "/photos/IMG-20261220-WA0066.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261220-WA0070.jpg", alt: "Students participating together at school" },
  { src: "/photos/IMG-20261220-WA0073.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0080.jpg", alt: "School campus view" },
  { src: "/photos/IMG-20261220-WA0082.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261220-WA0090.jpg", alt: "School event moment" },
  { src: "/photos/IMG-20261220-WA0101.jpg", alt: "Students during an activity at SMA" },
] as const

export default function MainGallery() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-7 py-4 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500 md:gap-9 md:py-8">
      <header className="relative overflow-hidden rounded-2xl border border-border/70 bg-card px-6 py-8 shadow-sm md:px-10 md:py-10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-amber-400/10 blur-3xl"
        />
        <div className="relative max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-sm font-medium text-amber-800 dark:text-amber-200">
            <Images className="size-4" aria-hidden="true" />
            Sankat Mochan Academy
          </div>
          <h1 className="font-heading text-3xl leading-tight font-semibold sm:text-4xl md:text-5xl">
            Moments from campus life
          </h1>
          <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
            A glimpse of our students, classrooms, celebrations, and everyday
            moments that make SMA a welcoming place to learn and grow.
          </p>
        </div>
      </header>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {galleryImages.map((image, index) => (
          <figure
            key={image.src}
            className="group overflow-hidden rounded-xl border border-border/70 bg-card shadow-sm"
          >
            <div className="relative aspect-[4/3] bg-muted">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                priority={index < 2}
              />
            </div>
          </figure>
        ))}
      </section>

      <section className="rounded-2xl border border-border/70 bg-muted/30 p-6 md:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <h2 className="font-heading text-2xl font-semibold">
              Want to see SMA in person?
            </h2>
            <p className="max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
              We&apos;d be happy to welcome you to campus and answer your
              questions about admissions and school life.
            </p>
          </div>
          <Link
            href="/contact"
            className={buttonVariants({
              size: "lg",
              className: "shrink-0 rounded-full",
            })}
          >
            Contact the school
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
