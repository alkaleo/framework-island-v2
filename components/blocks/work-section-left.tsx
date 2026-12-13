import type { ReactNode } from "react"

import { RotatingHero } from "@/components/blocks/rotating-hero"
import { cn } from "@/lib/utils"

type WorkSectionLeftProps = {
  eyebrow: string
  heading: string
  descriptionDesktop: string
  descriptionMobile: string
  illustration?: ReactNode
  className?: string
}

export function WorkSectionLeft({
  eyebrow,
  heading,
  descriptionDesktop,
  descriptionMobile,
  illustration,
  className,
}: WorkSectionLeftProps) {
  return (
    <div
      className={cn("flex flex-col gap-24 md:flex-1 md:self-stretch", className)}
    >
      <p className="text-body-md text-brand-primary">{eyebrow}</p>

      <div className="flex flex-col gap-8">
        <h2 className="text-h2">{heading}</h2>

        <p className="hidden text-body-lg text-text-secondary md:block">
          {descriptionDesktop}
        </p>

        <p className="text-body-md text-text-secondary md:hidden">
          {descriptionMobile}
        </p>
      </div>

      {illustration ?? (
        <RotatingHero className="h-120 w-120 md:h-200 md:w-200" />
      )}
    </div>
  )
}
