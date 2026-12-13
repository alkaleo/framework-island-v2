import { ArrowUpRight } from "lucide-react"

import { TextLink } from "@/components/ui/link"
import { cn } from "@/lib/utils"

export type SideCardProps = {
  title: string
  description: string
  eyebrow?: string
  titleTone?: "brand" | "primary"
  ctaLabel?: string
  href?: string
  className?: string
}

export function SideCard({
  title,
  description,
  eyebrow,
  titleTone = "brand",
  ctaLabel,
  href,
  className,
}: SideCardProps) {
  const showCta = Boolean(ctaLabel && href)

  return (
    <article className={cn("flex w-full flex-col items-start gap-16", className)}>
      {eyebrow ? (
        <p className="w-full text-body-md text-brand-primary">{eyebrow}</p>
      ) : null}

      <div className="flex w-full flex-col items-start gap-8">
        <h3
          className={cn(
            "w-full text-h3",
            titleTone === "primary" ? "text-text-primary" : "text-brand-primary"
          )}
        >
          {title}
        </h3>
        <p className="w-full text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary">
          {description}
        </p>
      </div>
      {showCta ? (
        <TextLink
          href={href}
          aria-label={ctaLabel}
          iconRight={<ArrowUpRight className="h-20 w-20" aria-hidden="true" />}
        >
          {ctaLabel}
        </TextLink>
      ) : null}
    </article>
  )
}
