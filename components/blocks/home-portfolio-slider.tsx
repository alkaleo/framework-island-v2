"use client"

import * as React from "react"
import Image from "next/image"

import { cn } from "@/lib/utils"

const AUTOPLAY_MS = 4000

type HomePortfolioItem = {
  company: string
  slug: string
  detailTitle: string
  detailDescription: string
  logoSrc: string
  logoAlt: string
  previewImageSrc: string
}

type HomePortfolioSliderProps = {
  className?: string
}

const homePortfolioItems: HomePortfolioItem[] = [
  {
    company: "Skywolf",
    slug: "skywolf",
    detailTitle: "Growth Stage",
    detailDescription: "200% YoY growth 3 years in a row.",
    logoSrc: "/images/ventures/skywolf/skywolf.webp",
    logoAlt: "Skywolf logo",
    previewImageSrc: "/images/ventures/skywolf/skywolf-1.webp",
  },
  {
    company: "Tradejoy",
    slug: "tradejoy",
    detailTitle: "Validation Stage",
    detailDescription: "Beta launched with customers.",
    logoSrc: "/images/ventures/tradejoy/tradejoy.webp",
    logoAlt: "TradeJoy logo",
    previewImageSrc: "/images/ventures/tradejoy/tradejoy-1.webp",
  },
  {
    company: "Wemes",
    slug: "wemes",
    detailTitle: "Product Expansion",
    detailDescription: "82% gross margin across 2 years.",
    logoSrc: "/images/ventures/wemes/wemes.webp",
    logoAlt: "Wemes logo",
    previewImageSrc: "/images/ventures/wemes/wemes-1.webp",
  },
  {
    company: "StoicCigar",
    slug: "stoic-cigar",
    detailTitle: "Launch Window",
    detailDescription: "3 markets activated in 9 months.",
    logoSrc: "/images/ventures/stoic-cigar/stoic-cigar.webp",
    logoAlt: "Stoic Cigar logo",
    previewImageSrc: "/images/ventures/stoic-cigar/stoic-cigar-1.webp",
  },
]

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

function HomePortfolioDots({
  count,
  activeIndex,
  onDotClick,
}: {
  count: number
  activeIndex: number
  onDotClick: (index: number) => void
}) {
  return (
    <div
      className="flex shrink-0 items-center gap-4 rounded-full bg-surface-secondary p-8"
      aria-label="Portfolio slides"
    >
      {Array.from({ length: count }, (_, index) => (
        <button
          key={`home-portfolio-dot-${index}`}
          type="button"
          aria-label={`Go to slide ${index + 1}`}
          aria-current={activeIndex === index ? true : undefined}
          onClick={() => onDotClick(index)}
          className="flex h-20 w-20 cursor-pointer items-center justify-center rounded-full"
        >
          <span
            className={cn(
              "size-8 rounded-full bg-text-primary",
              activeIndex === index ? "opacity-100" : "opacity-20"
            )}
          />
        </button>
      ))}
    </div>
  )
}

export function HomePortfolioSlider({ className }: HomePortfolioSliderProps) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [isPaused, setIsPaused] = React.useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()

  const itemCount = homePortfolioItems.length
  const activeItem = homePortfolioItems[activeIndex]

  const goToSlide = React.useCallback(
    (index: number) => {
      setActiveIndex(((index % itemCount) + itemCount) % itemCount)
    },
    [itemCount]
  )

  React.useEffect(() => {
    if (prefersReducedMotion || isPaused || itemCount <= 1) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % itemCount)
    }, AUTOPLAY_MS)

    return () => window.clearInterval(intervalId)
  }, [isPaused, prefersReducedMotion, itemCount])

  const slideTransitionClass = prefersReducedMotion
    ? undefined
    : "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"

  return (
    <section
      aria-label="Home portfolio slider"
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
      <div className="flex w-full flex-col gap-20">
        <div className="relative h-260 w-full overflow-hidden rounded-sm bg-surface-primary md:h-420">
          {homePortfolioItems.map((item, index) => {
            const isActive = index === activeIndex

            return (
              <Image
                key={item.slug}
                src={item.previewImageSrc}
                alt={`${item.company} preview`}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                priority={index === 0}
                className={cn(
                  "object-cover object-left-top",
                  slideTransitionClass,
                  isActive
                    ? "z-10 opacity-100"
                    : "pointer-events-none z-0 opacity-0"
                )}
              />
            )
          })}
        </div>

        <div
          className="flex w-full flex-col items-start gap-20 md:flex-row"
          aria-live="polite"
          aria-atomic="true"
        >
          <div className="flex w-full min-w-0 items-start gap-12 md:flex-1">
            <Image
              src={activeItem.logoSrc}
              alt={activeItem.logoAlt}
              width={32}
              height={32}
              className="size-32 shrink-0 object-contain"
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <h4 className="text-h4 leading-32 text-text-primary">
                {activeItem.company}
              </h4>
              <p className="text-body-md text-brand-primary">
                {activeItem.detailTitle}
              </p>
              <p className="text-body-md text-text-secondary">
                {activeItem.detailDescription}
              </p>
            </div>
          </div>

          <HomePortfolioDots
            count={itemCount}
            activeIndex={activeIndex}
            onDotClick={goToSlide}
          />
        </div>
      </div>
    </section>
  )
}
