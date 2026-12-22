import Image from "next/image"
import Link from "next/link"

import { Card, CardContent } from "@workspace/ui/components/card"
import { buttonVariants } from "@workspace/ui/components/button"
import { ArrowRight } from "@phosphor-icons/react/dist/ssr"

import AboutIcon from "./AboutIcon"
import AboutSection from "./AboutSection"
import ProfileCard from "@/components/profile"

type LeadershipSection = {
  id: string
  image: string
  name: string
  role: string
  about: string
  opening?: string
  quote?: string
  paragraphs: string[]
}

const quickFacts = [
  {
    title: "Structured academics",
    description:
      "Clear routines and strong fundamentals that help students learn with confidence.",
    icon: "bookOpen",
  },
  {
    title: "Holistic development",
    description:
      "Learning that balances academics, values, activities, and personal growth.",
    icon: "sparkle",
  },
  {
    title: "Supportive leadership",
    description:
      "A caring environment where students, teachers, and families grow together.",
    icon: "shieldCheck",
  },
] as const

const valuePillars = [
  {
    title: "Purposeful academics",
    description:
      "We focus on conceptual clarity, strong classroom habits, and a learning culture that helps students progress with confidence.",
    icon: "compass",
  },
  {
    title: "Character with compassion",
    description:
      "Education here is shaped by empathy, discipline, responsibility, and respect alongside academic achievement.",
    icon: "handHeart",
  },
  {
    title: "A campus built for growth",
    description:
      "Classrooms, activities, and everyday guidance come together to support curiosity and steady development.",
    icon: "buildings",
  },
] as const

const overviewParagraphs = [
  "Sankat Mochan Academy is a place where students are encouraged to grow academically, socially, and personally. Our approach gives learners a dependable foundation while our school culture promotes confidence, discipline, and curiosity.",
  "We believe every child carries unique strengths and untapped potential. That belief shapes how we teach, guide, and support students across every stage of learning.",
  "Beyond the classroom, students take part in activities that build teamwork, creativity, communication, and leadership. Education here is meant to be complete, not narrow.",
]

const campusHighlights = [
  "Focused classrooms that support everyday learning",
  "Activities that build confidence, teamwork, and expression",
  "A disciplined, caring environment for students and families",
  "Guidance that values both character and achievement",
] as const

const galleryPreview = [
  {
    src: "/photos/IMG-20261220-WA0010.jpg",
    alt: "Students gathered at Sankat Mochan Academy",
  },
  {
    src: "/photos/IMG-20261220-WA0020.jpg",
    alt: "School activity at Sankat Mochan Academy",
  },
  {
    src: "/photos/IMG-20261220-WA0030.jpg",
    alt: "Campus moment at Sankat Mochan Academy",
  },
  {
    src: "/photos/IMG-20261220-WA0040.jpg",
    alt: "Students participating in a school event",
  },
] as const

const leadershipSections: LeadershipSection[] = [
  {
    id: "director",
    image: "/management/director.jpg",
    name: "Mr. Surendra Pratap Singh",
    role: "Director & Founder",
    about:
      "Leads SMA with a long-term vision for accessible quality education, disciplined growth, and meaningful opportunities for every learner.",
    opening: "Dear parents, guardians, and staff members,",
    quote:
      "A school should do more than teach lessons. It should awaken ambition and help every child discover what they are capable of becoming.",
    paragraphs: [
      "Sankat Mochan Academy was founded to enlighten young minds and create a place where excellence can be nurtured with care. We believe education must strengthen thinking, build character, and open doors to possibility.",
      "Our progress reflects the shared effort of our staff, students, and parents. Together, we continue to build a school culture rooted in values, purpose, and steady growth.",
    ],
  },
  {
    id: "president",
    image: "/management/president.jpg",
    name: "Mrs. Aruna Singh",
    role: "President",
    about:
      "Supports the school's academic direction and student-centered culture through steady leadership, care, and commitment to quality.",
    opening: "My dear students,",
    quote:
      "Education is the key to success, and success is a journey, not a destination.",
    paragraphs: [
      "Education asks for commitment, patience, and a genuine love for learning. I encourage every student to approach studies with sincerity and to keep building knowledge step by step.",
      "When teachers guide with dedication and students learn with purpose, a school becomes a place where confidence and character grow together.",
    ],
  },
  {
    id: "principal",
    image: "/management/principal.jpg",
    name: "Mrs. Jyoti Singh",
    role: "Principal",
    about:
      "Guides the academic life of SMA with a focus on discipline, care, and everyday excellence in the classroom.",
    opening: "Dear students and parents,",
    quote:
      "Every child can shine when they are guided with patience, high expectations, and genuine care.",
    paragraphs: [
      "At Sankat Mochan Academy, we work to make learning meaningful, structured, and encouraging. Our classrooms aim to build strong habits, clear understanding, and respect for one another.",
      "We want every student to feel seen, supported, and inspired to do their best—both in studies and in life.",
    ],
  },
  {
    id: "manager",
    image: "/management/manager.jpg",
    name: "Mr. Rahul Maurya",
    role: "Manager",
    about:
      "Oversees the school's day-to-day functioning, helping create a smooth, supportive environment for students, staff, and families.",
    opening: "Dear school family,",
    quote:
      "If our school is a pen, the parents are the ink. Together, we can write the success story of our children's development.",
    paragraphs: [
      "Education should build more than academic ability. It should help students become thoughtful, responsible, and confident individuals ready for the world ahead.",
      "We work to maintain an environment where students can express themselves, grow in character, and feel supported by a strong partnership between school and home.",
    ],
  },
]

function MainAbout() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 py-4 md:gap-8 md:py-8 motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500">
      <section className="overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm">
        <div className="grid gap-6 p-6 md:p-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:p-10">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1.5 text-sm font-medium text-amber-800 dark:text-amber-200">
              <AboutIcon name="sparkle" className="size-4" />
              About SMA
            </div>

            <div className="space-y-4">
              <h1 className="max-w-3xl font-heading text-3xl leading-tight font-semibold text-balance sm:text-4xl md:text-5xl">
                A school built to shape confident learners and grounded human
                beings.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                Sankat Mochan Academy combines academic discipline, personal
                development, and a caring school culture to help students grow
                with clarity, character, and purpose.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="#aboutschool"
                className={buttonVariants({ className: "rounded-full" })}
              >
                Explore our story
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/contact"
                className={buttonVariants({
                  variant: "outline",
                  className: "rounded-full",
                })}
              >
                Contact the school
              </Link>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {quickFacts.map(({ title, description, icon }) => (
                <div
                  key={title}
                  className="rounded-xl border border-border/70 bg-muted/30 p-4"
                >
                  <div className="mb-3 inline-flex rounded-lg bg-background p-2 text-foreground ring-1 ring-border/60">
                    <AboutIcon name={icon} className="size-4" />
                  </div>
                  <h2 className="text-sm font-semibold text-foreground sm:text-base">
                    {title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <div className="relative min-h-72 overflow-hidden rounded-xl border border-border/70 bg-muted sm:min-h-full">
              <Image
                src="/photos/IMG-20261220-WA0026.jpg"
                alt="Students and campus life at Sankat Mochan Academy"
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 55vw, 40vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-5 text-white">
                <p className="text-xs font-semibold tracking-[0.18em] text-white/75 uppercase">
                  Campus life
                </p>
                <p className="mt-2 max-w-sm text-base leading-6 font-medium text-balance">
                  A welcoming environment where structure and opportunity grow
                  together.
                </p>
              </div>
            </div>

            <div className="grid gap-4">
              <div className="relative min-h-44 overflow-hidden rounded-xl border border-border/70 bg-muted">
                <Image
                  src="/photos/IMG-20261220-WA0018.jpg"
                  alt="Sankat Mochan Academy school campus"
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
              <div className="flex flex-col justify-between rounded-xl border border-sky-500/15 bg-sky-500/[0.06] p-5">
                <div className="inline-flex w-fit items-center gap-2 rounded-full border border-sky-500/20 bg-background/80 px-3 py-1 text-xs font-semibold tracking-[0.16em] uppercase">
                  <AboutIcon name="usersThree" className="size-3.5" />
                  Community first
                </div>
                <p className="mt-4 text-sm leading-6 text-foreground sm:text-base">
                  Families, teachers, and students work together here. That sense
                  of shared responsibility shapes the school experience every
                  day.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="flex flex-wrap gap-2 px-1">
        {[
          { href: "#aboutschool", label: "Our story" },
          { href: "#campuslife", label: "Campus life" },
          { href: "#leadership", label: "Leadership" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-full border border-border/70 bg-background px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            {item.label}
          </Link>
        ))}
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        {valuePillars.map(({ title, description, icon }) => (
          <Card key={title} className="h-full border-border/70 bg-card transition-shadow duration-200 hover:shadow-sm">
            <CardContent className="flex h-full flex-col gap-3 p-5">
              <div className="inline-flex size-10 items-center justify-center rounded-xl bg-muted text-foreground ring-1 ring-border/60">
                <AboutIcon name={icon} className="size-5" />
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

      <AboutSection
        id="aboutschool"
        label="Our story"
        title="Why families choose SMA"
        description="A focused academic environment, value-based learning, and steady support for every stage of student growth."
      >
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start">
          <div className="space-y-4">
            {overviewParagraphs.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-7 text-muted-foreground"
              >
                {paragraph}
              </p>
            ))}
          </div>

          <Card className="gap-0 border-border/70 bg-muted/20 py-0 shadow-sm">
            <CardContent className="space-y-4 p-5">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                  Mission
                </p>
                <p className="mt-2 text-sm leading-6 text-foreground sm:text-base">
                  To nurture well-rounded individuals with knowledge, critical
                  thinking, ethics, and a lasting love for learning.
                </p>
              </div>
              <div className="h-px bg-border/70" />
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                  Vision
                </p>
                <p className="mt-2 text-sm leading-6 text-foreground sm:text-base">
                  To help students emerge as confident, compassionate, and
                  responsible citizens prepared to contribute meaningfully to
                  the world around them.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </AboutSection>

      <AboutSection
        id="campuslife"
        label="Campus life"
        title="Learning spaces that support curiosity"
        description="The campus experience is designed to support both structure and exploration across academics, activities, and student life."
      >
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-start">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="relative min-h-72 overflow-hidden rounded-xl border border-border/70 bg-muted sm:col-span-2">
              <Image
                src="/photos/IMG-20261220-WA0039.jpg"
                alt="Students at Sankat Mochan Academy campus"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.02]"
              />
            </div>
            {galleryPreview.map((image) => (
              <div
                key={image.src}
                className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border/70 bg-muted"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              </div>
            ))}
          </div>

          <div className="space-y-4">
            {campusHighlights.map((highlight) => (
              <div
                key={highlight}
                className="flex items-start gap-3 rounded-xl border border-border/70 bg-background p-4"
              >
                <div className="mt-0.5 inline-flex size-8 items-center justify-center rounded-full bg-amber-500/10 text-amber-700 dark:text-amber-300">
                  <AboutIcon name="shieldCheck" className="size-4" />
                </div>
                <p className="text-sm leading-6 text-foreground sm:text-base">
                  {highlight}
                </p>
              </div>
            ))}

            <div className="rounded-xl border border-border/70 bg-muted/30 p-5">
              <p className="font-heading text-lg font-semibold text-foreground">
                See more from school life
              </p>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                Explore moments from classrooms, activities, and campus events in
                our photo gallery.
              </p>
              <Link
                href="/gallery"
                className={buttonVariants({
                  variant: "outline",
                  className: "mt-4 rounded-full",
                })}
              >
                View gallery
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </AboutSection>

      <AboutSection
        id="leadership"
        label="Leadership"
        title="Guidance that shapes the school culture"
        description="The institution is guided by leaders who value discipline, educational quality, and long-term student development."
      >
        <div className="space-y-6">
          {leadershipSections.map((section) => (
            <div
              key={section.id}
              id={section.id}
              className="grid scroll-mt-24 gap-6 rounded-2xl border border-border/70 bg-card p-4 shadow-sm sm:p-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start"
            >
              <div className="lg:pr-2">
                <ProfileCard
                  summary={section.about}
                  image={section.image}
                  name={section.name}
                  designation={section.role}
                  imageAlt={`${section.name}, ${section.role} at Sankat Mochan Academy`}
                />
              </div>

              <div className="space-y-4 self-center">
                {section.opening ? (
                  <p className="text-base font-semibold text-foreground">
                    {section.opening}
                  </p>
                ) : null}

                {section.quote ? (
                  <blockquote className="rounded-xl border border-sky-500/15 bg-sky-500/[0.06] px-4 py-3 text-base leading-7 font-medium text-foreground italic">
                    “{section.quote}”
                  </blockquote>
                ) : null}

                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-7 text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </AboutSection>
    </div>
  )
}

export default MainAbout
