"use client"

import * as React from "react"
import Image from "next/image"

import { SliderControls } from "@/components/ui/slider-controls"
import { cn } from "@/lib/utils"

const AUTOPLAY_MS = 3000
const FALLBACK_IMAGE = "/images/ventures-project-01.svg"

export type ProjectSliderProps = {
  images: string[]
  imageAltPrefix: string
  caption?: string
  className?: string
}

function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false)

  React.useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches)

    updatePreference()
    mediaQuery.addEventListener("change", updatePreference)

    return () => mediaQuery.removeEventListener("change", updatePreference)
  }, [])

  return prefersReducedMotion
}

export function ProjectSlider({
  images,
  imageAltPrefix,
  className,
}: ProjectSliderProps) {
  const safeImages = images.length > 0 ? images : [FALLBACK_IMAGE]
  const slideCount = safeImages.length
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [isPaused, setIsPaused] = React.useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()

  const goToSlide = React.useCallback(
    (index: number) => {
      setActiveIndex(((index % slideCount) + slideCount) % slideCount)
    },
    [slideCount]
  )

  React.useEffect(() => {
    if (prefersReducedMotion || isPaused || slideCount <= 1) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slideCount)
    }, AUTOPLAY_MS)

    return () => window.clearInterval(intervalId)
  }, [isPaused, prefersReducedMotion, slideCount])

  return (
    <div
      className={cn("w-full", className)}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false)
        }
      }}
    >
      <div
        className="relative aspect-[1440/900] w-full overflow-hidden rounded-xs border border-border bg-surface-secondary md:rounded-sm"
        aria-live="polite"
        aria-atomic="true"
        aria-label={`${imageAltPrefix} image slider`}
      >
        {safeImages.map((src, index) => {
          const isActive = index === activeIndex

          return (
            <Image
              key={src}
              src={src}
              alt={`${imageAltPrefix} preview ${index + 1}`}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              priority={index === 0}
              className={cn(
                "object-cover object-top",
                prefersReducedMotion
                  ? isActive
                    ? "opacity-100"
                    : "pointer-events-none opacity-0"
                  : cn(
                      "transition-[opacity,transform] duration-500 ease-out",
                      isActive
                        ? "z-10 translate-y-0 scale-100 opacity-100"
                        : "pointer-events-none z-0 translate-y-4 scale-[1.02] opacity-0"
                    )
              )}
            />
          )
        })}

        {slideCount > 1 ? (
          <div className="absolute bottom-16 left-1/2 z-20 -translate-x-1/2">
            <SliderControls
              variant="dots"
              count={slideCount}
              activeIndex={activeIndex}
              onDotClick={goToSlide}
              className="cursor-pointer [&_button]:cursor-pointer [&_button]:hover:opacity-80"
            />
          </div>
        ) : null}
      </div>
    </div>
  )
}
