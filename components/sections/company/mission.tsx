import { cn } from "@/lib/utils"

type CompanyMissionProps = {
  className?: string
}

const stats = [
  "2 Active Ventures",
  "200%+ Growth at Skywolf",
  "3 Team Members",
  "More Ventures in Development",
]

export function CompanyMission({ className }: CompanyMissionProps) {
  return (
    <section className={cn("w-full px-20 py-48 md:px-60 md:py-120", className)}>
      <div className="flex flex-col gap-16">
        <p className="text-body-md text-brand-primary">What We Do</p>
        <h3 className="max-w-880 text-h3 text-text-primary md:text-h3">
          Build and scale companies on a shared platform of technology, operating
          systems, and AI infrastructure.
        </h3>

        <div className="mt-16 flex flex-col gap-12 md:flex-row md:items-center md:gap-0">
          {stats.map((stat, index) => (
            <p
              key={index}
              className={cn(
                "text-body-sm text-text-secondary",
                index > 0 ? "md:border-l md:border-border md:pl-16 md:ml-16" : undefined
              )}
            >
              {stat}
            </p>
          ))}
        </div>
      </div>
    </section>
  )
}
