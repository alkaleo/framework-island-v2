import Image from "next/image"

import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const HOW_WE_WORK_ILLUSTRATION_SRC = "/images/illustrations/06.webp"

const ENGAGEMENT_ITEMS = [
  "Reusable infrastructure",
  "Custom implementation",
  "Operational thinking",
] as const

export type HowWeWorkProps = {
  className?: string
}

export function HowWeWork({ className }: HowWeWorkProps) {
  return (
    <section
      className={cn(
        "w-full min-w-0 max-w-full border-t border-border px-20 pb-48 pt-20 md:border-t-0 md:px-60 md:py-100",
        className
      )}
    >
      <div className="flex w-full min-w-0 flex-col gap-32 md:flex-row md:items-stretch md:gap-40">
        <div className="order-2 flex min-w-0 flex-1 flex-col gap-32 md:order-1 md:gap-40">
          <div className="flex max-w-600 flex-col gap-24">
            <div className="flex flex-col gap-8">
              <h2 className="text-h2 text-text-primary">
                <span className="block">Built Differently Than</span>
                <span className="block">Traditional Agencies</span>
              </h2>
              <p className="text-body-lg text-text-secondary">
                {"We don't start every project with a blank screen."}
                <br />
                {
                  "We start with the infrastructure, frameworks, and systems we've already built — then customize them around how your business actually works."
                }
              </p>
            </div>

            <Button
              href="/contact"
              size="small"
              variant="stroke"
              ctaName="contact"
              ctaLocation="groundwork_how_we_work_section"
            >
              Get in Touch
            </Button>
          </div>

          <div className="flex max-w-600 flex-col gap-20">
            <div className="flex flex-col gap-8">
              <p className="text-body-lg text-brand-primary">
                Every engagement combines:
              </p>
              <ul className="list-disc pl-24 text-body-md font-light text-text-secondary">
                {ENGAGEMENT_ITEMS.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <p className="text-body-md font-light text-text-primary">
              {
                "This allows us to move quickly without forcing your business into a rigid, off-the-shelf product."
              }
            </p>
          </div>
        </div>

        <div className="relative order-1 h-240 w-full min-w-0 shrink-0 overflow-hidden rounded-xs bg-surface-secondary md:order-2 md:h-auto md:min-h-320 md:flex-1 md:rounded-sm md:self-stretch">
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              src={HOW_WE_WORK_ILLUSTRATION_SRC}
              alt=""
              width={480}
              height={310}
              sizes="(min-width: 768px) 480px, 280px"
              className="h-180 w-280 max-w-full object-contain object-bottom md:h-300 md:w-480"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
