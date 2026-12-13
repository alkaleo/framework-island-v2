import { Check, X } from "lucide-react"

import { cn } from "@/lib/utils"

type ComparisonRow = {
  oldDesktop: string
  newDesktop: string
  oldMobile?: string
  newMobile?: string
}

type ComparisonProps = {
  className?: string
}

const comparisonRows: ComparisonRow[] = [
  {
    oldDesktop: "Headcount-led growth",
    newDesktop: "Outcome-led growth",
  },
  {
    oldDesktop: "Knowledge trapped in people",
    newDesktop: "Knowledge captured",
  },
  {
    oldDesktop: "Software built only for humans",
    newDesktop: "Software built for humans and AI",
  },
  {
    oldDesktop: "Manual coordination everywhere",
    newDesktop: "Increasingly autonomous operations",
  },
]

export function Comparison({ className }: ComparisonProps) {
  return (
    <section className={cn("w-full px-20 py-48 md:px-60 md:py-96", className)}>
      <div className="flex flex-col gap-32 md:gap-40">
        <div className="max-w-[44rem] space-y-10 md:space-y-12">
          <p className="text-body-md text-brand-primary">Why the platform exists</p>
          <h2 className="text-h2">The Next Generation of Companies</h2>
        </div>

        <div className="w-full">
          <div className="grid grid-cols-2 gap-x-24 md:gap-x-40">
            <h3 className="pb-16 text-body-md uppercase tracking-[0.1em] text-brand-secondary md:pb-20 md:text-body-lg">
              Old way
            </h3>
            <h3 className="pb-16 text-body-md uppercase tracking-[0.1em] text-brand-primary md:pb-20 md:text-body-lg">
              New way
            </h3>
          </div>

          {comparisonRows.map((row, i) => (
            <div
              key={`${row.oldDesktop}-${row.newDesktop}`}
              className={cn(
                "grid grid-cols-2 gap-x-24 border-t border-border/60 py-16 md:gap-x-40 md:py-20",
                i === comparisonRows.length - 1 ? "border-b border-border/60" : undefined
              )}
            >
              <ComparisonCell
                tone="old"
                desktopText={row.oldDesktop}
                mobileText={row.oldMobile}
                icon={<X className="h-10 w-10" strokeWidth={2.75} aria-hidden="true" />}
              />

              <ComparisonCell
                tone="new"
                desktopText={row.newDesktop}
                mobileText={row.newMobile}
                icon={
                  <Check
                    className="h-10 w-10"
                    strokeWidth={2.5}
                    aria-hidden="true"
                  />
                }
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ComparisonCell({
  desktopText,
  mobileText,
  icon,
  tone,
}: {
  desktopText: string
  mobileText?: string
  icon: React.ReactNode
  tone: "old" | "new"
}) {
  return (
    <div className="flex items-center gap-10 md:gap-12">
      <div
        aria-hidden="true"
        className={cn(
          "flex h-20 w-20 shrink-0 items-center justify-center rounded-full text-surface-primary md:h-24 md:w-24",
          tone === "old" ? "bg-brand-secondary" : "bg-brand-primary"
        )}
      >
        {icon}
      </div>

      <p className="text-body-sm leading-20 text-text-primary md:text-body-lg md:leading-28 md:text-text-secondary">
        <span className="md:hidden">{mobileText ?? desktopText}</span>
        <span className="hidden md:inline">{desktopText}</span>
      </p>
    </div>
  )
}
