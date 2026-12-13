import { StatsCard } from "@/components/cards/stats-card"
import { TickerGroundwork } from "@/components/ticker/ticker-groundwork"
import { cn } from "@/lib/utils"

const INFRASTRUCTURE_STATS = [
  {
    value: "250+",
    title: "Prebuilt Components",
    description:
      "Reusable software components, integrations, workflows, and AI building blocks.",
  },
  {
    value: "30+",
    title: "Internal Frameworks",
    description:
      "Proven systems and deployment frameworks developed through real-world implementation work.",
  },
  {
    value: "~30",
    title: "Day Deployments",
    description:
      "Many implementations can move from kickoff to deployment in weeks, not quarters.",
  },
] as const

export type InfrastructureProps = {
  className?: string
}

export function Infrastructure({ className }: InfrastructureProps) {
  return (
    <section
      className={cn(
        "w-full min-w-0 max-w-full px-20 py-48 md:px-60 md:py-120",
        className
      )}
    >
      <div className="flex w-full min-w-0 flex-col gap-40 md:gap-60">
        <div className="flex flex-col gap-40 md:gap-28">
          <h2 className="text-h2 text-text-primary">
            Reusable Infrastructure. Custom Deployments.
          </h2>

          <div className="flex flex-col gap-40 md:flex-row md:items-start md:gap-40">
            {INFRASTRUCTURE_STATS.map((stat) => (
              <StatsCard
                key={stat.title}
                value={stat.value}
                title={stat.title}
                description={stat.description}
                className="min-w-0 flex-1"
              />
            ))}
          </div>
        </div>

        <div className="h-px w-full shrink-0 bg-border" aria-hidden="true" />

        <TickerGroundwork className="w-full min-w-0" />
      </div>
    </section>
  )
}
