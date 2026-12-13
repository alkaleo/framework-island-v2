import { cn } from "@/lib/utils"

type CompanyPrinciplesProps = {
  className?: string
}

const principles = [
  { title: "Ownership", description: "Act like builders." },
  { title: "Curiosity", description: "Stay curious." },
  { title: "Optimism", description: "Focus on solutions." },
  { title: "Relationships", description: "Play long-term games." },
]

const symbols = [
  { symbol: "○", label: "Ownership" },
  { symbol: "◉", label: "Curiosity" },
  { symbol: "☀", label: "Optimism" },
  { symbol: "◎", label: "Relationships" },
  { symbol: "∞", label: "Long-term" },
]

export function CompanyPrinciples({ className }: CompanyPrinciplesProps) {
  return (
    <section
      className={cn(
        "w-full px-20 py-48 md:px-60 md:py-120 border-b border-border",
        className
      )}
    >
      <div className="flex flex-col gap-32 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-16 md:flex-row md:items-start md:gap-0">
          {principles.map((principle, index) => (
            <div
              key={principle.title}
              className={cn(
                "flex flex-col gap-4",
                index > 0 ? "md:border-l md:border-border md:pl-16 md:ml-16" : undefined
              )}
            >
              <p className="text-body-md font-medium text-text-primary">
                {principle.title}
              </p>
              <p className="text-body-sm text-text-secondary">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-row items-center gap-16">
          {symbols.map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-4">
              <span className="text-h3 text-text-secondary">{item.symbol}</span>
              <span className="text-body-xs text-text-tertiary">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
