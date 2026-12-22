import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Images } from "@phosphor-icons/react/dist/ssr"

import { buttonVariants } from "@workspace/ui/components/button"

const galleryImages = [
  { src: "/photos/IMG-20261017-WA0049.jpg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261017-WA0050.jpg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261017-WA0051.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261017-WA0052.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261017-WA0053.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261017-WA0054.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261017-WA0055.jpg", alt: "School celebration at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261017-WA0056.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261017-WA0057.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261017-WA0059.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261017-WA0063.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261219-WA0017.jpg", alt: "School event moment at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0000.jpeg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261220-WA0003.jpeg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0006.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261220-WA0007.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261220-WA0008.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261220-WA0009.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261220-WA0010.jpg", alt: "School celebration at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0011.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261220-WA0012.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261220-WA0013.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0014.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261220-WA0015.jpg", alt: "School event moment at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0016.jpg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261220-WA0017.jpg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0018.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261220-WA0019.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261220-WA0020.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261220-WA0021.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261220-WA0022.jpg", alt: "School celebration at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0023.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261220-WA0024.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261220-WA0025.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0026.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261220-WA0027.jpg", alt: "School event moment at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0028.jpg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261220-WA0029.jpg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0030.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261220-WA0031.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261220-WA0032.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261220-WA0033.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261220-WA0034.jpg", alt: "School celebration at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0035.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261220-WA0036.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261220-WA0037.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0038.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261220-WA0039.jpg", alt: "School event moment at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0040.jpg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261220-WA0041.jpg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0042.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261220-WA0043.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261220-WA0044.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261220-WA0045.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261220-WA0046.jpg", alt: "School celebration at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0047.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261220-WA0048.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261220-WA0049.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0050.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261220-WA0051.jpg", alt: "School event moment at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0052.jpg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261220-WA0053.jpg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0054.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261220-WA0055.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261220-WA0056.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261220-WA0057.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261220-WA0058.jpg", alt: "School celebration at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0059.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261220-WA0060.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261220-WA0061.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0062.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261220-WA0063.jpg", alt: "School event moment at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0064.jpg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261220-WA0065.jpg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0066.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261220-WA0067.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261220-WA0068.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261220-WA0069.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261220-WA0070.jpg", alt: "School celebration at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0071.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261220-WA0072.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261220-WA0073.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0074.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261220-WA0075.jpg", alt: "School event moment at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0076.jpg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261220-WA0077.jpg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0078.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261220-WA0079.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261220-WA0080.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261220-WA0081.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261220-WA0082.jpg", alt: "School celebration at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0083.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261220-WA0084.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261220-WA0085.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0086.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261220-WA0087.jpg", alt: "School event moment at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0088.jpg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261220-WA0089.jpg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0090.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261220-WA0091.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261220-WA0092.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261220-WA0093.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261220-WA0094.jpg", alt: "School celebration at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0095.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261220-WA0096.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261220-WA0097.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0098.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261220-WA0099.jpg", alt: "School event moment at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0100.jpg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261220-WA0101.jpg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0102.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261220-WA0103.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261220-WA0104.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261220-WA0105.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261220-WA0106.jpg", alt: "School celebration at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0107.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261220-WA0108.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261220-WA0109.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0110.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261220-WA0111.jpg", alt: "School event moment at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0112.jpg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261220-WA0113.jpg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0114.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261220-WA0115.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261220-WA0116.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261220-WA0117.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261220-WA0118.jpg", alt: "School celebration at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0119.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261220-WA0120.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261220-WA0121.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0122.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261220-WA0123.jpg", alt: "School event moment at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0124.jpg", alt: "Students gathered on the school campus" },
  { src: "/photos/IMG-20261220-WA0125.jpg", alt: "Campus life at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261220-WA0126.jpg", alt: "Students during a school activity" },
  { src: "/photos/IMG-20261220-WA0127.jpg", alt: "Students participating in a school event" },
  { src: "/photos/IMG-20261220-WA0128.jpg", alt: "A cheerful moment from school life" },
  { src: "/photos/IMG-20261221-WA0006.jpg", alt: "Students during a school program" },
  { src: "/photos/IMG-20261221-WA0007.jpg", alt: "School celebration at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261221-WA0008.jpg", alt: "Campus gathering and student activities" },
  { src: "/photos/IMG-20261221-WA0009.jpg", alt: "A memorable moment at SMA" },
  { src: "/photos/IMG-20261221-WA0010.jpg", alt: "A school day at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261221-WA0011.jpg", alt: "Students and campus life at SMA" },
  { src: "/photos/IMG-20261221-WA0012.jpg", alt: "School event moment at Sankat Mochan Academy" },
  { src: "/photos/IMG-20261221-WA0013.jpg", alt: "Students gathered on the school campus" },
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
          <p className="text-sm font-medium text-muted-foreground">
            {galleryImages.length} photos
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
                loading={index < 2 ? "eager" : "lazy"}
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
