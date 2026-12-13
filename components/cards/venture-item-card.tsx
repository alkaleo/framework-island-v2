import { ChevronRight } from "lucide-react"
import Image from "next/image"

import { Link } from "@/components/ui/link"
import { cn } from "@/lib/utils"

export type VentureDetail = {
  label: string
  value: string
}

export type VentureItem = {
  slug: string
  name: string
  type: "VENTURE" | "PROJECT"
  title: string
  description: string
  proofPoint?: string
  linkLabel?: string
  linkHref?: string
  logoSrc?: string
  logoAlt?: string
  details?: VentureDetail[]
}

export type VentureItemCardVariant = "text-left" | "text-right"

export type VentureItemCardProps = {
  item: VentureItem
  variant?: VentureItemCardVariant
  className?: string
}

export function VentureItemCard({
  item,
  variant = "text-left",
  className,
}: VentureItemCardProps) {
  const isTextRight = variant === "text-right"
  const showLink = Boolean(item.linkHref && item.linkLabel)
  const showLogo = Boolean(item.logoSrc)

  const layout = (
    <div
      className={cn(
        "flex flex-col gap-24 md:items-stretch md:gap-40",
        isTextRight ? "md:flex-row-reverse" : "md:flex-row"
      )}
    >
      <div className="flex flex-1 flex-col gap-12">
        <div className="flex flex-col gap-8">
          <h3 className="text-h3">{item.title}</h3>

          <p className="text-body-md text-text-secondary md:text-body-lg">
            {item.description}
          </p>

          {item.proofPoint ? (
            <p className="text-body-md font-medium text-text-primary">
              {item.proofPoint}
            </p>
          ) : null}
        </div>

        {item.details?.length ? (
          <div className="mt-auto flex flex-wrap items-center gap-x-12 gap-y-4 text-body-sm text-text-secondary">
            {item.details.map((detail, i) => (
              <span key={detail.label} className="flex items-center gap-x-4">
                {i > 0 && <span className="mr-8 text-border" aria-hidden="true">·</span>}
                <span className="font-medium">{detail.label}:</span> {detail.value}
              </span>
            ))}
          </div>
        ) : null}

        {showLink ? (
          <Link
            href={item.linkHref!}
            aria-label={item.linkLabel}
            target="_blank"
            rel="noopener noreferrer"
            iconRight={<ChevronRight className="h-20 w-20" aria-hidden="true" />}
          >
            {item.linkLabel}
          </Link>
        ) : null}
      </div>

      {showLogo ? (
        <div className="order-first flex w-full shrink-0 items-center justify-start rounded-sm bg-surface-secondary p-32 md:order-none md:w-[280px] md:justify-center md:p-40">
          <div className="relative h-[80px] w-[200px]">
            <Image
              src={item.logoSrc!}
              alt={item.logoAlt ?? `${item.name} logo`}
              fill
              className="object-contain"
              sizes="200px"
            />
          </div>
        </div>
      ) : null}
    </div>
  )

  return (
    <article
      className={cn(
        "px-20 py-32 md:px-60 md:py-64",
        className
      )}
    >
      {layout}
    </article>
  )
}
