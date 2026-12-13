"use client"

import * as React from "react"
import Image from "next/image"
import { Quote } from "lucide-react"

import { cn } from "@/lib/utils"

const AUTOPLAY_MS = 4000

export type TestimonialItem = {
  quote: string
  name: string
  role: string
  imageSrc: string
  imageAlt: string
}

export type TestimonialSliderProps = {
  items?: TestimonialItem[]
  className?: string
}

const defaultTestimonials: TestimonialItem[] = [
  {
    quote:
      "The team is agile, quick, responsive, and affordable. So as far as web development goes specifically, I couldn't have asked for anything better or anything more.",
    name: "Vance Taylor",
    role: "Founder, Stoic Cigars",
    imageSrc: "/images/testimonials/vance-taylor.webp",
    imageAlt: "Vance Taylor",
  },
  {
    quote:
      "The team is agile, quick, responsive, and affordable. So as far as web development goes specifically, I couldn't have asked for anything better or anything more.",
    name: "Vance Taylor",
    role: "Founder, Company Name",
    imageSrc: "/images/testimonials/vance-taylor.webp",
    imageAlt: "Vance Taylor",
  },
  {
    quote:
      "The team is agile, quick, responsive, and affordable. So as far as web development goes specifically, I couldn't have asked for anything better or anything more.",
    name: "Vance Taylor",
    role: "Founder, Company Name",
    imageSrc: "/images/testimonials/vance-taylor.webp",
    imageAlt: "Vance Taylor",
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

type TestimonialDotsProps = {
  count: number
  activeIndex: number
  onDotClick: (index: number) => void
}

function TestimonialDots({ count, activeIndex, onDotClick }: TestimonialDotsProps) {
  return (
    <div
      className="inline-flex w-fit self-start shrink-0 items-center gap-8"
      role="group"
      aria-label="Testimonial slides"
    >
      {Array.from({ length: count }, (_, index) => (
        <button
          key={`testimonial-dot-${index}`}
          type="button"
          aria-label={`Go to testimonial ${index + 1}`}
          aria-current={activeIndex === index ? true : undefined}
          onClick={() => onDotClick(index)}
          className="flex shrink-0 cursor-pointer items-center justify-center rounded-full"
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

function useSlideTransition(prefersReducedMotion: boolean) {
  return prefersReducedMotion
    ? undefined
    : "transition-[opacity,transform] duration-500 ease-out motion-reduce:transition-none"
}

export function TestimonialSlider({
  items = defaultTestimonials,
  className,
}: TestimonialSliderProps) {
  const [activeIndex, setActiveIndex] = React.useState(0)
  const [isPaused, setIsPaused] = React.useState(false)
  const [autoplayKey, setAutoplayKey] = React.useState(0)
  const prefersReducedMotion = usePrefersReducedMotion()
  const slideCount = items.length
  const slideTransitionClass = useSlideTransition(prefersReducedMotion)

  const goToSlide = React.useCallback(
    (index: number) => {
      if (slideCount === 0) return
      setActiveIndex(((index % slideCount) + slideCount) % slideCount)
      setAutoplayKey((key) => key + 1)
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
    if (activeIndex >= slideCount && slideCount > 0) {
      setActiveIndex(0)
    }
  }, [activeIndex, slideCount])

  React.useEffect(() => {
    if (prefersReducedMotion || isPaused || slideCount <= 1) {
      return
    }

    const intervalId = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % slideCount)
    }, AUTOPLAY_MS)

    return () => window.clearInterval(intervalId)
  }, [isPaused, prefersReducedMotion, slideCount, autoplayKey])

  if (slideCount === 0) {
    return null
  }

  return (
    <figure
      tabIndex={0}
      className={cn(
        "m-0 flex min-w-0 max-w-720 flex-col gap-16 outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand-primary",
        className
      )}
      aria-roledescription="carousel"
      aria-label="Testimonials"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsPaused(false)
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault()
          goToPrevious()
        }
        if (event.key === "ArrowRight") {
          event.preventDefault()
          goToNext()
        }
      }}
    >
      <Quote
        className="h-20 w-20 shrink-0 rotate-180 text-border md:h-24 md:w-24"
        aria-hidden="true"
      />

      <div
        className="relative w-full min-w-0"
        aria-live="polite"
        aria-atomic="true"
      >
        {items.map((item, index) => {
          const isActive = index === activeIndex

          return (
            <div
              key={`${item.name}-${index}`}
              className={cn(
                "flex w-full min-w-0 flex-col gap-16",
                slideTransitionClass,
                isActive
                  ? "relative z-10 opacity-100"
                  : "pointer-events-none absolute inset-x-0 top-0 z-0 opacity-0",
                !prefersReducedMotion && !isActive ? "translate-y-2" : undefined
              )}
              aria-hidden={!isActive}
            >
              <blockquote className="min-w-0 text-body-lg leading-relaxed text-brand-primary md:text-h3">
                {item.quote}
              </blockquote>

              <figcaption className="flex min-w-0 items-center gap-12">
                <div className="h-48 w-48 shrink-0 overflow-hidden rounded-xxs">
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    width={72}
                    height={72}
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="flex min-w-0 flex-1 flex-col gap-2">
                  <p className="text-body-md font-normal text-text-primary">
                    {item.name}
                  </p>
                  <p className="text-body-sm font-light text-text-secondary">
                    {item.role}
                  </p>
                </div>
              </figcaption>
            </div>
          )
        })}
      </div>

      {slideCount > 1 ? (
        <TestimonialDots
          count={slideCount}
          activeIndex={activeIndex}
          onDotClick={goToSlide}
        />
      ) : null}
    </figure>
  )
}
