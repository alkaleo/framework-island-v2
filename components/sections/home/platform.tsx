import { ArrowUpRight } from "lucide-react"

import { PlatformInfoCard } from "@/components/cards/platform-info-card"
import { TextLink } from "@/components/ui/link"
import { cn } from "@/lib/utils"

type PlatformCard = {
  title: string
  description: string
  imageSrc: string
  imageClassName?: string
}

type PlatformProps = {
  className?: string
}

const platformCards: PlatformCard[] = [
  {
    title: "Technology",
    description: "Shared infrastructure. AI systems. Integrations.",
    imageSrc: "/images/hero/hero-company.webp",
    imageClassName: "mix-blend-darken",
  },
  {
    title: "Operations",
    description: "Reusable playbooks. Hiring. Execution.",
    imageSrc: "/images/hero/hero-resources.webp",
    imageClassName: "mix-blend-darken",
  },
  {
    title: "Culture",
    description: "Shared principles. Decision support. Long-term focus.",
    imageSrc: "/images/hero/hero-ventures.webp",
    imageClassName: "mix-blend-multiply",
  },
]

export function Platform({ className }: PlatformProps) {
  return (
    <section className={cn("w-full", className)}>
      <div className="flex flex-col gap-40 rounded-md bg-surface-secondary px-20 py-48 md:gap-60 md:rounded-lg md:p-60">
        <div className="flex flex-col gap-20 md:gap-24">
          <p className="text-body-md text-brand-primary">Platform</p>

          <div className="flex flex-col gap-8">
            <h2 className="text-h2">One foundation. Multiple companies</h2>
            <p className="text-body-lg text-text-secondary">
              Framework Island deploys the same infrastructure, frameworks, and culture to launch and grow companies
            </p>
          </div>

          <TextLink
            href="/platform"
            aria-label="Learn more about the platform"
            iconRight={<ArrowUpRight className="h-20 w-20" aria-hidden="true" />}
            ctaName="learn_more"
            ctaLocation="homepage_platform_section"
          >
            Learn more
          </TextLink>
        </div>

        <div className="flex flex-col gap-32 md:flex-row md:items-start md:gap-40">
          {platformCards.map((card) => (
            <PlatformInfoCard
              key={card.title}
              className="w-full md:basis-[calc(50%-16px)] xl:basis-[calc(33.333%-22px)]"
              title={card.title}
              description={card.description}
              imageSrc={card.imageSrc}
              imageClassName={card.imageClassName}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
