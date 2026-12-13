import { ChevronLeft, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

type SliderControlsDotsVariant = {
  variant: "dots"
  count: number
  activeIndex: number
  onDotClick: (index: number) => void
  className?: string
}

type SliderControlsArrowsVariant = {
  variant: "arrows"
  onPrevious?: () => void
  onNext?: () => void
  previousLabel?: string
  nextLabel?: string
  disabledPrevious?: boolean
  disabledNext?: boolean
  className?: string
}

type SliderControlsCombinedVariant = {
  variant: "combined"
  count: number
  activeIndex: number
  onDotClick: (index: number) => void
  onPrevious?: () => void
  onNext?: () => void
  previousLabel?: string
  nextLabel?: string
  disabledPrevious?: boolean
  disabledNext?: boolean
  className?: string
}

export type SliderControlsProps =
  | SliderControlsDotsVariant
  | SliderControlsArrowsVariant
  | SliderControlsCombinedVariant

function renderDotButtons(
  count: number,
  activeIndex: number,
  onDotClick: (index: number) => void
) {
  return Array.from({ length: count }, (_, index) => (
    <button
      key={`slider-dot-${index}`}
      type="button"
      aria-label={`Go to slide ${index + 1}`}
      aria-current={activeIndex === index ? true : undefined}
      onClick={() => onDotClick(index)}
      className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full transition-colors"
    >
      <span
        className={cn(
          "rounded-full",
          activeIndex === index ? "h-8 w-8 bg-text-primary" : "h-8 w-8 bg-border"
        )}
      />
    </button>
  ))
}

function renderArrowButtons(
  onPrevious: (() => void) | undefined,
  onNext: (() => void) | undefined,
  previousLabel: string,
  nextLabel: string,
  disabledPrevious: boolean | undefined,
  disabledNext: boolean | undefined
) {
  return (
    <>
      <button
        type="button"
        onClick={() => onPrevious?.()}
        aria-label={previousLabel}
        disabled={disabledPrevious}
        className="flex items-center justify-center rounded-full text-text-primary transition-opacity hover:opacity-70 disabled:text-border disabled:opacity-50"
      >
        <ChevronLeft className="h-20 w-20" />
      </button>
      <button
        type="button"
        onClick={() => onNext?.()}
        aria-label={nextLabel}
        disabled={disabledNext}
        className="flex items-center justify-center rounded-full text-text-primary transition-opacity hover:opacity-70 disabled:text-border disabled:opacity-50"
      >
        <ChevronRight className="h-20 w-20" />
      </button>
    </>
  )
}

export function SliderControls(props: SliderControlsProps) {
  if (props.variant === "dots") {
    const { count, activeIndex, onDotClick, className } = props
    return (
      <div
        className={cn(
          "inline-flex items-center gap-4 rounded-full bg-surface-secondary p-8",
          className
        )}
        aria-label="Slide controls"
      >
        {renderDotButtons(count, activeIndex, onDotClick)}
      </div>
    )
  }

  if (props.variant === "arrows") {
    const {
      onPrevious,
      onNext,
      previousLabel,
      nextLabel,
      disabledPrevious,
      disabledNext,
      className,
    } = props
    const prev = previousLabel ?? "Previous slide"
    const next = nextLabel ?? "Next slide"
    return (
      <div
        className={cn(
          "inline-flex items-center gap-12 rounded-full bg-surface-secondary p-16",
          className
        )}
      >
        {renderArrowButtons(
          onPrevious,
          onNext,
          prev,
          next,
          disabledPrevious,
          disabledNext
        )}
      </div>
    )
  }

  const {
    count,
    activeIndex,
    onDotClick,
    onPrevious,
    onNext,
    previousLabel,
    nextLabel,
    disabledPrevious,
    disabledNext,
    className,
  } = props
  const prev = previousLabel ?? "Previous slide"
  const next = nextLabel ?? "Next slide"

  return (
    <div
      className={cn(
        "inline-flex items-center gap-12 rounded-full bg-surface-secondary p-16",
        className
      )}
      aria-label="Slide controls"
    >
      <button
        type="button"
        onClick={() => onPrevious?.()}
        aria-label={prev}
        disabled={disabledPrevious}
        className="flex shrink-0 items-center justify-center rounded-full text-text-primary transition-opacity hover:opacity-70 disabled:text-border disabled:opacity-50"
      >
        <ChevronLeft className="h-20 w-20" />
      </button>
      <div
        className="flex items-center gap-4"
        role="group"
        aria-label="Slides"
      >
        {renderDotButtons(count, activeIndex, onDotClick)}
      </div>
      <button
        type="button"
        onClick={() => onNext?.()}
        aria-label={next}
        disabled={disabledNext}
        className="flex shrink-0 items-center justify-center rounded-full text-text-primary transition-opacity hover:opacity-70 disabled:text-border disabled:opacity-50"
      >
        <ChevronRight className="h-20 w-20" />
      </button>
    </div>
  )
}
