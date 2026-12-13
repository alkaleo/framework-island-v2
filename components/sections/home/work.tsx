import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type WorkProps = {
  className?: string
  variant?: "default" | "platform"
}

export function Work({ className, variant = "default" }: WorkProps) {
  return (
    <section className={cn("w-full px-20 py-48 md:px-60 md:py-120", className)}>
      <div className="flex flex-col items-center gap-24 text-center md:gap-32">
        <h2 className="text-h2 text-text-primary">See the Platform</h2>

        <div>
          <Button
            size="large"
            variant="stroke"
            href="/platform"
            ctaName="get_started"
            ctaLocation="homepage_bottom_cta"
          >
            Explore the Platform
          </Button>
        </div>
      </div>
    </section>
  )
}
