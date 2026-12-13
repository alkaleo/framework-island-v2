"use client"

import * as React from "react"
import Image from "next/image"

import { SliderControls } from "@/components/ui/slider-controls"
import { cn } from "@/lib/utils"

const AUTOPLAY_MS = 4000

type PortfolioItem = {
  company: string
  slug: string
  category: string
  detailTitle: string
  detailDescription: string
  logoSrc: string
  detailIllustrationSrc: string
  previewImageSrc: string
}

type PortfolioSliderProps = {
  className?: string
}

const portfolioItems: PortfolioItem[] = [
  {
    company: "Skywolf",
    slug: "skywolf",
    category: "Legislative Intelligence · GovTech Platform",
    detailTitle: "Growth Stage",
    detailDescription: "200% YoY growth 3 years in a row.",
    logoSrc: "/images/ventures/skywolf/skywolf.webp",
    detailIllustrationSrc: "/images/illustration-4.webp",
    previewImageSrc: "/images/ventures/skywolf/skywolf-1.webp",
  },
  {
    company: "Tradejoy",
    slug: "tradejoy",
    category: "Commerce Operations · B2B Workflow Platform",
    detailTitle: "Validation Stage",
    detailDescription: "Beta launched with customers.",
    logoSrc: "/images/ventures/tradejoy/tradejoy.webp",
    detailIllustrationSrc: "/images/illustration-4.webp",
    previewImageSrc: "/images/ventures/tradejoy/tradejoy-1.webp",
  },
  {
    company: "Wemes",
    slug: "wemes",
    category: "Knowledge Systems · AI Collaboration Platform",
    detailTitle: "Product Expansion",
    detailDescription: "82% gross margin across 2 years.",
    logoSrc: "/images/ventures/wemes/wemes.webp",
    detailIllustrationSrc: "/images/illustration-4.webp",
    previewImageSrc: "/images/ventures/wemes/wemes-1.webp",
  },
  {
    company: "StoicCigar",
    slug: "stoic-cigar",
    category: "Luxury Retail · Membership Commerce Platform",
    detailTitle: "Launch Window",
    detailDescription: "3 markets activated in 9 months.",
    logoSrc: "/images/ventures/stoic-cigar/stoic-cigar.webp",
    detailIllustrationSrc: "/images/illustration-4.webp",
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

export function PortfolioSlider({ className }: PortfolioSliderProps) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [isPaused, setIsPaused] = React.useState(false)
  const prefersReducedMotion = usePrefersReducedMotion()

  const itemCount = portfolioItems.length
  const activeItem = portfolioItems[activeIndex]

  const goToSlide = React.useCallback(
    (index: number) => {
      setActiveIndex(((index % itemCount) + itemCount) % itemCount)
    },
    [itemCount]
  )

  const goToPrevious = React.useCallback(() => {
    goToSlide(activeIndex - 1)
  }, [activeIndex, goToSlide])

  const goToNext = React.useCallback(() => {
    goToSlide(activeIndex + 1)
  }, [activeIndex, goToSlide])

  React.useEffect(() => {
    if (prefersReducedMotion || isPaused || itemCount <= 1) return

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % itemCount)
    }, AUTOPLAY_MS)

    return () => window.clearInterval(intervalId)
  }, [isPaused, prefersReducedMotion, itemCount])

  return (
    <section
      aria-label="Portfolio slider"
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
      <div className="flex flex-col gap-24">
        <div className="grid" aria-live="polite" aria-atomic="true">
          {portfolioItems.map((item, index) => {
            const isActive = index === activeIndex

            return (
              <div
                key={item.slug}
                className={cn(
                  "col-start-1 row-start-1 grid grid-cols-1 gap-16 md:grid-cols-2",
                  prefersReducedMotion
                    ? isActive
                      ? "opacity-100"
                      : "pointer-events-none opacity-0"
                    : cn(
                        "transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isActive
                          ? "z-10 translate-y-0 opacity-100"
                          : "pointer-events-none z-0 translate-y-8 opacity-0"
                      )
                )}
              >
                <div className="flex flex-col gap-16">
                  <div className="flex items-center gap-16 rounded-sm border border-border bg-surface-primary p-20">
                    <Image
                      src={item.logoSrc}
                      alt={`${item.company} logo`}
                      width={32}
                      height={32}
                      className="size-32 shrink-0 object-contain"
                    />

                    <p className="text-h4 text-text-primary">
                      {item.company.toUpperCase()}
                    </p>
                  </div>

                  <article className="relative overflow-hidden rounded-sm border border-border bg-surface-secondary p-20">
                    <div className="relative z-10 flex max-w-[75%] flex-col gap-12">
                      <h4 className="text-h4 text-brand-primary">
                        {item.detailTitle}
                      </h4>
                      <p className="text-body-lg text-text-primary">
                        {item.detailDescription}
                      </p>
                    </div>

                    <Image
                      src={item.detailIllustrationSrc}
                      alt=""
                      width={120}
                      height={120}
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-16 right-8 size-120 object-contain"
                    />
                  </article>
                </div>

                <article className="relative aspect-[292/213] overflow-hidden rounded-sm border border-border bg-surface-secondary md:aspect-auto">
                  <Image
                    src={item.previewImageSrc}
                    alt={`${item.company} preview`}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    priority={index === 0}
                    className="object-cover object-left-top"
                  />
                </article>
              </div>
            )
          })}
        </div>

        <div className="flex items-center justify-between gap-16">
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <p className="text-h3 text-brand-primary">{activeItem.company}</p>
            <p className="text-body-sm text-text-secondary">
              {activeItem.category}
            </p>
          </div>

          <SliderControls
            variant="arrows"
            onPrevious={goToPrevious}
            onNext={goToNext}
            className="shrink-0 cursor-pointer [&_button]:cursor-pointer [&_button]:hover:opacity-80"
          />
        </div>
      </div>
    </section>
  )
}