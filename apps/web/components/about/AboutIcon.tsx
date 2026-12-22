"use client"

import {
  ArrowRight,
  BookOpen,
  Buildings,
  Compass,
  HandHeart,
  ShieldCheck,
  Sparkle,
  UsersThree,
} from "@phosphor-icons/react"

const icons = {
  arrowRight: ArrowRight,
  bookOpen: BookOpen,
  buildings: Buildings,
  compass: Compass,
  handHeart: HandHeart,
  shieldCheck: ShieldCheck,
  sparkle: Sparkle,
  usersThree: UsersThree,
}

type AboutIconName = keyof typeof icons

type AboutIconProps = {
  name: AboutIconName
  className: string
}

function AboutIcon({ name, className }: AboutIconProps) {
  const Icon = icons[name]

  return <Icon weight="duotone" className={className} />
}

export default AboutIcon
