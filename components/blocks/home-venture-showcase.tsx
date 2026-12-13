import Image from "next/image"

import { cn } from "@/lib/utils"

type HomeVenture = {
  slug: string
  name: string
  headline: string
  href?: string
  logoSrc?: string
  logoAlt?: string
  blockColor: string
  logoClassName?: string
  inDevelopment?: boolean
}

type HomeVentureShowcaseProps = {
  className?: string
}

const homeVentures: HomeVenture[] = [
  {
    slug: "skywolf",
    name: "Skywolf",
    headline:
      "Legislative intelligence platform. Growing 200%+ annually for three consecutive years.",
    href: "https://skywolf.ai/",
    logoSrc: "/images/ventures/skywolf/skywolf.webp",
    logoAlt: "Skywolf",
    blockColor: "#151413",
    logoClassName: "brightness-0 invert",
  },
  {
    slug: "tradejoy",
    name: "TradeJoy",
    headline:
      "Operating system for trade associations. Emerging from beta.",
    href: "https://tradejoy.ai/",
    logoSrc: "/images/ventures/tradejoy/tradejoy.webp",
    logoAlt: "TradeJoy",
    blockColor: "#5B2C8E",
    logoClassName: "brightness-0 invert",
  },
  {
    slug: "in-development",
    name: "In Development",
    headline:
      "Additional companies are currently being incubated and evaluated for launch",
    blockColor: "#575757",
    inDevelopment: true,
  },
]

function VentureCard({ venture }: { venture: HomeVenture }) {
  const content = (
    <>
      <div
        className={cn(
          "relative size-240 md:size-280",
          !venture.inDevelopment
            ? "transition-opacity duration-300 group-hover:opacity-90 motion-reduce:transition-none"
            : undefined
        )}
        style={{ backgroundColor: venture.blockColor }}
      >
        {venture.inDevelopment ? (
          <div className="flex h-full items-center justify-center p-32">
            <span className="text-label uppercase tracking-[0.12em] text-surface-primary/80">
              Coming soon
            </span>
          </div>
        ) : (
          <Image
            src={venture.logoSrc!}
            alt={venture.logoAlt!}
            fill
            className={cn(
              "object-contain p-[32%] md:p-[34%]",
              venture.logoClassName
            )}
            sizes="280px"
          />
        )}
      </div>

      <div className="flex w-240 flex-col gap-8 md:w-280 md:gap-12">
        <h3 className="text-h3 text-brand-primary">{venture.name}</h3>
        <p className="text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary">
          {venture.headline}
        </p>
      </div>
    </>
  )

  if (venture.inDevelopment || !venture.href) {
    return (
      <div className="inline-flex w-fit flex-col gap-24">{content}</div>
    )
  }

  return (
    <a
      href={venture.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Visit ${venture.name}`}
      className="group inline-flex w-fit flex-col gap-24"
    >
      {content}
    </a>
  )
}

export function HomeVentureShowcase({ className }: HomeVentureShowcaseProps) {
  return (
    <div
      className={cn(
        "flex w-fit flex-wrap gap-x-40 gap-y-32 md:gap-x-48",
        className
      )}
    >
      {homeVentures.map((venture) => (
        <VentureCard key={venture.slug} venture={venture} />
      ))}
    </div>
  )
}
