import { VenturesOverviewCard } from "@/components/sections/ventures/ventures-overview-card"
import { cn } from "@/lib/utils"

const overviewCards = [
  {
    title: "Shared Assets",
    description: "Technology, infrastructure, and AI systems",
    imageSrc: "/images/illustrations/shared-foundation.png",
    imageAlt: "Architectural foundation illustration",
    imageWidth: 112,
    imageHeight: 96,
    imageOffsetLeft: 0,
    imageOffsetBottom: 0,
  },
  {
    title: "Operating Frameworks",
    description: "Reusable operating systems for product development, go-to-market execution, customer success, and company operations",
    imageSrc: "/images/illustrations/operating-model.png",
    imageAlt: "Blueprint and compass illustration",
    imageWidth: 288,
    imageHeight: 192,
    imageOffsetLeft: -88,
    imageOffsetBottom: -62,
  },
  {
    title: "Studio Pipeline",
    description: "Skywolf, TradeJoy, and additional ventures in development",
    imageSrc: "/images/illustrations/studio-pipeline.png",
    imageAlt: "City skyline illustration",
    imageWidth: 252,
    imageHeight: 168,
    imageOffsetLeft: -57,
    imageOffsetBottom: -44,
  },
]

type PlatformOverviewProps = {
  className?: string
}

export function PlatformOverview({ className }: PlatformOverviewProps) {
  return (
    <section className={cn("w-full", className)}>
      <div className="flex flex-col gap-32 px-20 py-48 md:gap-40 md:px-60 md:py-120">
        <div className="flex flex-col gap-20 md:gap-24">
          <h2 className="text-h2">One foundation. Multiple companies</h2>
          <p className="text-body-lg text-text-secondary">
            Every company we build starts with the same foundation: technology,
            operating systems, and culture
          </p>
        </div>

        <div className="flex flex-col gap-32 md:flex-row md:items-start md:gap-40">
          {overviewCards.map((card) => (
            <VenturesOverviewCard key={card.title} {...card} />
          ))}
        </div>
      </div>
    </section>
  )
}
