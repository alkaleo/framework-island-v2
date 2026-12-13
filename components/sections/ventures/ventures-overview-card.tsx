import Image from "next/image"

import { cn } from "@/lib/utils"

type VenturesOverviewCardProps = {
  title: string
  description: string
  imageSrc: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  imageOffsetLeft: number
  imageOffsetBottom: number
  className?: string
}

export function VenturesOverviewCard({
  title,
  description,
  imageSrc,
  imageAlt,
  imageWidth,
  imageHeight,
  imageOffsetLeft,
  imageOffsetBottom,
  className,
}: VenturesOverviewCardProps) {
  return (
    <article
      className={cn(
        "flex w-full flex-col items-start gap-24 md:basis-[calc(50%-16px)] xl:basis-[calc(33.333%-22px)]",
        className
      )}
    >
      <div className="relative h-80 w-full shrink-0 overflow-hidden md:h-96">
        <Image
          src={imageSrc}
          alt={imageAlt}
          width={imageWidth}
          height={imageHeight}
          className="pointer-events-none absolute mix-blend-darken"
          style={{ left: imageOffsetLeft, bottom: imageOffsetBottom }}
        />
      </div>

      <div className="flex w-full min-w-0 flex-col items-start gap-8 md:gap-12">
        <h3 className="w-full text-h3 text-brand-primary">{title}</h3>
        <p className="w-full text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary">
          {description}
        </p>
      </div>
    </article>
  )
}
