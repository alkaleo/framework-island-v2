import { ArrowUpRight } from "lucide-react"

import { HomeVentureShowcase } from "@/components/blocks/home-venture-showcase"
import { PortfolioSlider } from "@/components/blocks/portfolio-slider"
import { TextLink } from "@/components/ui/link"
import { cn } from "@/lib/utils"

type PortfolioProps = {
  className?: string
  useLegacySlider?: boolean
}

export function Portfolio({ className, useLegacySlider = false }: PortfolioProps) {
  return (
    <section className={cn("w-full px-20 py-48 md:px-60 md:py-120", className)}>
      <div className="flex flex-col gap-40 md:gap-48">
        <div className="flex flex-col gap-24">
          <p className="text-body-md text-brand-primary">Ventures</p>

          <div className="flex flex-col gap-8">
            <h2 className="text-h2">Two active ventures today. More in development.</h2>
          </div>

          <TextLink
            href="/ventures"
            aria-label="Learn more about our ventures"
            iconRight={<ArrowUpRight className="h-20 w-20" aria-hidden="true" />}
            ctaName="ventures"
            ctaLocation="homepage_portfolio_section"
          >
            Learn more
          </TextLink>
        </div>

        {useLegacySlider ? (
          <PortfolioSlider />
        ) : (
          <HomeVentureShowcase />
        )}
      </div>
    </section>
  )
}
