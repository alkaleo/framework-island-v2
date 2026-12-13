import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export type CtaProps = {
  className?: string
}

export function Cta({ className }: CtaProps) {
  return (
    <section
      className={cn(
        "w-full min-w-0 max-w-full px-20 py-48 md:px-60 md:py-100",
        className
      )}
    >
      <div className="mx-auto flex w-full min-w-0 max-w-880 flex-col items-center gap-24 text-center md:gap-32">
        <div className="flex flex-col gap-12">
          <h2 className="text-h3 text-text-primary">
            <span className="block">Building the Infrastructure</span>
            <span className="block">
              for <span className="text-brand-secondary">{"What's Next"}</span>
            </span>
          </h2>

          <p className="text-body-lg text-text-secondary">
            AI is changing how companies operate. Groundwork helps founder-led
            companies build the systems to take advantage of it. We bring the
            infrastructure, engineering, and operational thinking. You bring the
            problem worth solving.
          </p>
        </div>

        <Button
          href="/contact"
          size="large"
          variant="fill"
          aria-label="Book a discovery call"
          ctaName="book_call"
          ctaLocation="groundwork_cta_section"
        >
          Book a Discovery Call
        </Button>
      </div>
    </section>
  )
}
