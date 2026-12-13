import { cn } from "@/lib/utils"

type EquityProps = {
  className?: string
}

export function Equity({ className }: EquityProps) {
  return (
    <section
      className={cn("w-full px-20 py-48 md:px-60 md:py-120", className)}
    >
      <div className="flex max-w-720 flex-col gap-20 md:gap-24">
        <p className="text-body-md text-brand-primary">How We Partner</p>
        <h2 className="text-h2">Equity that scales with the work</h2>
        <p className="text-body-lg text-text-secondary">
          Depending on the venture, Framework Island takes 5%-49% equity — in
          exchange for funding or subsidizing the product, technology, and
          business-development infrastructure it takes to get the company off
          the ground. Our first milestone for every venture is roughly $1M ARR
          with strong retention and continued growth. From there, we transfer
          more decision-making to the venture&apos;s own team, until
          we&apos;re no longer needed day-to-day.
        </p>
      </div>
    </section>
  )
}
