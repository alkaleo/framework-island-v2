import Image from "next/image"

import { cn } from "@/lib/utils"

type CompanyCultureProps = {
  className?: string
}

export function CompanyCulture({ className }: CompanyCultureProps) {
  return (
    <section className={cn("w-full rounded-md md:rounded-lg bg-gradient-to-b from-surface-secondary to-surface-primary px-20 md:px-60", className)}>
      <div className="w-full box-border overflow-hidden pt-48 pb-40 md:pt-80 md:pb-60">
        <div className="flex min-w-0 flex-col gap-32 md:flex-row md:items-end md:justify-between md:gap-40">
          <div className="flex min-w-0 max-w-720 flex-col gap-32 md:gap-20">
            <div className="flex flex-col gap-8 md:gap-12">
              <h2 className="text-h2">Our Culture</h2>
              <p className="text-body-lg text-text-secondary">
                Technology can be copied. Products can be replicated. Markets can
                change overnight
              </p>
            </div>

            <div className="flex flex-col gap-16 text-body-md text-text-secondary md:gap-20 md:text-body-lg">
              <p>What endures is how people work together.</p>
              <p>
                Every company built at Framework Island inherits a common set of
                principles that shape how we make decisions, solve problems, and
                treat one another
              </p>
            </div>
          </div>

          <div className="relative hidden h-300 w-420 shrink-0 self-end md:block">
            <Image
              src="/images/illustrations/08.webp"
              alt="Open book illustration representing culture and principles"
              fill
              sizes="420px"
              className="object-contain object-bottom"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
