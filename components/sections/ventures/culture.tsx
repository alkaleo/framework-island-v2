import { cn } from "@/lib/utils"

type VenturesCultureProps = {
  className?: string
}

export function VenturesCulture({ className }: VenturesCultureProps) {
  return (
    <section
      className={cn(
        "w-full rounded-md md:rounded-lg bg-gradient-to-b from-surface-secondary to-surface-primary px-20 md:px-60",
        className
      )}
    >
      <div className="w-full box-border overflow-hidden pt-48 pb-40 md:pt-80 md:pb-60">
        <div className="flex min-w-0 flex-col gap-32 md:flex-row md:items-end md:justify-between md:gap-40">
          <div className="flex min-w-0 max-w-720 flex-col gap-32 md:gap-20">
            <div className="flex flex-col gap-8 md:gap-12">
              <h2 className="text-h2">How we build</h2>
              <p className="text-body-lg text-text-secondary">
                Every venture starts where knowledge compounds and communities
                show up for each other.
              </p>
            </div>

            <p className="text-body-md text-text-secondary md:text-body-lg">
              We do not chase trends. We build where institutional memory is
              trapped, where groups need each other, and where AI can turn
              scattered context into something durable. Different industries.
              Same substrate — the two problems that keep appearing wherever
              humans try to organize themselves.
            </p>
          </div>

          <div className="relative hidden h-300 w-420 shrink-0 self-end md:block">
            <img
                src="/images/company-culture.webp"
                alt="Open book illustration representing how we build ventures"
                className="h-full w-full object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
