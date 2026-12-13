"use client"

import * as React from "react"
import Image from "next/image"

import { SliderControls } from "@/components/ui/slider-controls"
import { cn } from "@/lib/utils"

const AUTOPLAY_MS = 3000
const FALLBACK_IMAGE = "/images/ventures-project-01.svg"
const DEFAULT_GROWTH_ILLUSTRATION = "/images/illustration-4.webp"

export type ProjectSliderProps = {
  images: string[]
  imageAltPrefix: string
  className?: string
  caption?: string
  title?: string
  logoSrc?: string
  logoAlt?: string
  growthLabel?: string
  growthDescription?: string
  growthIllustrationSrc?: string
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

function deriveTitle(imageAltPrefix: string, title?: string) {
  if (title) {
    return title
  }

  return imageAltPrefix.replace(/\s+project$/i, "").trim() || imageAltPrefix
}

function deriveLogoSrc(images: string[], logoSrc?: string) {
  if (logoSrc) {
    return logoSrc
  }

  const firstVentureImage = images.find((src) =>
    /^\/images\/ventures\/[^/]+\/[^/]+-\d+\.webp$/.test(src)
  )

  if (!firstVentureImage) {
    return undefined
  }

  const match = firstVentureImage.match(
    /^(\/images\/ventures\/([^/]+))\/\2-\d+\.webp$/
  )

  if (!match) {
    return undefined
  }

  return `${match[1]}/${match[2]}.webp`
}

export function ProjectSlider({
  images,
  imageAltPrefix,
  className,
  caption,
  title,
  logoSrc,
  logoAlt,
  growthLabel = "Growth Stage",
  growthDescription = "200% YoY growth 3 years in a row.",
  growthIllustrationSrc = DEFAULT_GROWTH_ILLUSTRATION,
}: ProjectSliderProps) {
  const safeImages = images.length > 0 ? images : [FALLBACK_IMAGE]
  const slideCount = safeImages.length
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [isPaused, setIsPaused] = React.useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()

  const displayTitle = deriveTitle(imageAltPrefix, title)
  const resolvedLogoSrc = deriveLogoSrc(safeImages, logoSrc)
  const resolvedLogoAlt = logoAlt ?? `${displayTitle} logo`

  const goToSlide = React.useCallback(
    (index: number) => {
      setActiveIndex(((index % slideCount) + slideCount) % slideCount)
    },
    [slideCount]
  )

  const goToPrevious = React.useCallback(() => {
    goToSlide(activeIndex - 1)
  }, [activeIndex, goToSlide])

  const goToNext = React.useCallback(() => {
    goToSlide(activeIndex + 1)
  }, [activeIndex, goToSlide])

  React.useEffect(() => {
    if (prefersReducedMotion || isPaused || slideCount <= 1) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slideCount)
    }, AUTOPLAY_MS)

    return () => window.clearInterval(intervalId)
  }, [isPaused, prefersReducedMotion, slideCount])

  const slideTransitionClass = prefersReducedMotion
    ? undefined
    : "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"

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
        className="flex flex-col gap-20 rounded-xs bg-text-primary p-16 md:gap-16 md:rounded-sm md:p-20"
        aria-live="polite"
        aria-atomic="true"
        aria-label={`${imageAltPrefix} project slider`}
      >
        <div className="grid min-h-320 grid-cols-1 gap-16 md:min-h-400 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:grid-rows-[auto_1fr] md:gap-16">
          <div className="flex min-h-80 items-center gap-20 rounded-xs bg-text-primary p-20 md:col-start-1 md:row-start-1 md:min-h-100 md:rounded-sm">
            {resolvedLogoSrc ? (
              <Image
                src={resolvedLogoSrc}
                alt={resolvedLogoAlt}
                width={48}
                height={48}
                className="h-48 w-48 shrink-0 object-contain"
              />
            ) : null}
            <p className="text-h4 text-surface-primary md:text-h3">
              {displayTitle.toUpperCase()}
            </p>
          </div>

          <article className="relative flex min-h-120 flex-col justify-center overflow-hidden rounded-xs bg-surface-secondary p-20 md:col-start-1 md:row-start-2 md:min-h-0 md:rounded-sm">
            <Image
              src={growthIllustrationSrc}
              alt=""
              width={120}
              height={120}
              aria-hidden="true"
              className="pointer-events-none absolute right-12 top-12 h-80 w-80 object-contain md:right-20 md:top-20 md:h-100 md:w-100"
            />
            <div className="relative z-10 flex flex-col gap-8 pr-80 md:pr-100">
              <p className="text-h4 text-brand-primary md:text-h3">
                {growthLabel}
              </p>
              <p className="text-body-md text-text-primary md:text-body-lg">
                {growthDescription}
              </p>
            </div>
          </article>

          <div className="relative min-h-200 overflow-hidden rounded-xs bg-surface-secondary md:col-start-2 md:row-span-2 md:row-start-1 md:min-h-0 md:rounded-sm">
            {safeImages.map((src, index) => {
              const isActive = index === activeIndex

              return (
                <Image
                  key={`${src}-${index}`}
                  src={src}
                  alt={`${imageAltPrefix} screenshot ${index + 1}`}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  priority={index === 0}
                  className={cn(
                    "absolute inset-0 object-cover object-left-top",
                    slideTransitionClass,
                    prefersReducedMotion
                      ? isActive
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
                      : isActive
                        ? "z-10 translate-y-0 scale-100 opacity-100"
                        : "pointer-events-none z-0 translate-y-8 scale-[1.01] opacity-0"
                  )}
                />
              )
            })}
          </div>
        </div>

        <div className="flex items-end justify-between gap-16">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <p className="text-h3 text-brand-primary">{displayTitle}</p>
            {caption ? (
              <p className="text-body-sm text-border">{caption}</p>
            ) : null}
          </div>

          {slideCount > 1 ? (
            <SliderControls
              variant="arrows"
              onPrevious={goToPrevious}
              onNext={goToNext}
              className="shrink-0 cursor-pointer bg-surface-primary [&_button]:cursor-pointer [&_button]:hover:opacity-80"
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}
