import { ArrowRight } from "lucide-react"

import { Link } from "@/components/ui/link"
import { cn } from "@/lib/utils"

type WorkWithUsProps = {
  className?: string
}

export function WorkWithUs({ className }: WorkWithUsProps) {
  return (
    <section
      className={cn(
        "w-full px-20 py-48 md:px-60 md:py-120",
        className
      )}
    >
      <div className="flex flex-col gap-32 md:gap-40">
        <div className="flex max-w-720 flex-col gap-20 md:gap-24">
          <h2 className="text-h2">Why These Ventures Move Faster</h2>
          <p className="text-body-lg text-text-secondary">
            Every venture starts with the same platform of technology,
            operating systems, and culture.
          </p>
          <Link
            href="/platform"
            aria-label="Explore the Platform"
            iconRight={<ArrowRight className="h-20 w-20" aria-hidden="true" />}
            ctaName="get_started"
            ctaLocation="ventures_work_with_us_section"
          >
            Explore the Platform
          </Link>
        </div>
      </div>
    </section>
  )
}
