import Image from "next/image"

import { cn } from "@/lib/utils"

type RotatingHeroProps = {
  imageSrc?: string
  imageAlt?: string
  className?: string
}

export function RotatingHero({
  imageSrc = "/images/hero/hero-platform.webp",
  imageAlt = "Work illustration",
  className,
}: RotatingHeroProps) {
  return (
    <div
      className={cn(
        // DEFAULT SIZE (fallback dacă nu dai className)
        "h-120 w-120 text-border md:h-200 md:w-200 spin-slow",
        className
      )}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        width={1200}
        height={800}
        className="h-full w-full object-cover"
        priority
      />
    </div>
  )
}