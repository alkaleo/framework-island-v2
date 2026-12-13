import type { ReactNode } from "react"
import { ArrowUpRight, Briefcase, PiggyBank, Rocket } from "lucide-react"

import { PlatformInfoCard } from "@/components/cards/platform-info-card"
import { TextLink } from "@/components/ui/link"
import { cn } from "@/lib/utils"

type ModelCard = {
  title: string
  description: string
  illustration: ReactNode
}

type ModelProps = {
  className?: string
}

const modelCards: ModelCard[] = [
  {
    title: "Agency",
    description:
      "Hands-on with the work — ships product, builds systems, and keeps the business running day to day.",
    illustration: <Briefcase className="h-32 w-32" aria-hidden="true" />,
  },
  {
    title: "Venture Studio",
    description:
      "Builds new companies from the ground up, partnering for the long haul as they grow into something real.",
    illustration: <Rocket className="h-32 w-32" aria-hidden="true" />,
  },
  {
    title: "Fund",
    description:
      "Backs ambitious founders across a wide portfolio, spreading support and conviction across many bets.",
    illustration: <PiggyBank className="h-32 w-32" aria-hidden="true" />,
  },
]

export function Model({ className }: ModelProps) {
  return (
    <section className={cn("w-full px-20 py-48 md:px-60 md:py-96", className)}>
      <div className="flex flex-col gap-40 md:gap-60">
        <div className="flex max-w-[44rem] flex-col gap-10 md:gap-12">
          <p className="text-body-md text-brand-primary">Model</p>
          <h2 className="text-h2">
            Not quite an agency. Not quite a studio. Not quite a fund.
          </h2>
          <p className="text-body-lg text-text-secondary">
            We borrow what works from all three — and leave the weaknesses
            behind.
          </p>
        </div>

        <div className="flex flex-col gap-32 md:flex-row md:items-start md:gap-40">
          {modelCards.map((card) => (
            <PlatformInfoCard
              key={card.title}
              className="w-full text-brand-primary md:basis-[calc(33.333%-27px)]"
              title={card.title}
              description={card.description}
              illustration={card.illustration}
            />
          ))}
        </div>

        <div className="flex max-w-[44rem] flex-col gap-24 md:gap-32">
          <TextLink
            href="/resources/blog/the-framework-island-experiment"
            aria-label="Read the full thesis behind Framework Island's model"
            iconRight={<ArrowUpRight className="h-20 w-20" aria-hidden="true" />}
            ctaName="learn_more"
            ctaLocation="homepage_model_section"
          >
            Read the full thesis
          </TextLink>
        </div>
      </div>
    </section>
  )
}
