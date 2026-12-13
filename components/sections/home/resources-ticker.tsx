"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

import { IconButton } from "@/components/ui/icon-button"
import { cn } from "@/lib/utils"

type ResourcesTickerProps = {
  children: React.ReactNode
  className?: string
}

function withPrefixedKeys(children: React.ReactNode, prefix: string) {
  return React.Children.map(children, (child, index) => {
    if (!React.isValidElement(child)) return child

    const element = child as React.ReactElement<{ key?: string | number }>
    const key =
      element.key != null
        ? `${prefix}-${String(element.key)}`
        : `${prefix}-${index}`

    return React.cloneElement(element, { key })
  })
}

const SCROLL_SPEED_PX_PER_SEC = 36
const MANUAL_NAV_PAUSE_MS = 1500

export function ResourcesTicker({ children, className }: ResourcesTickerProps) {
  const trackRef = React.useRef<HTMLDivElement>(null)
  const isHoveredRef = React.useRef(false)
  const pauseUntilRef = React.useRef(0)

  React.useEffect(() => {
    const track = trackRef.current
    if (!track) return

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return
    }

    let frameId: number
    let lastTime: number | null = null

    const step = (time: number) => {
      if (lastTime === null) {
        lastTime = time
      }
      const delta = time - lastTime
      lastTime = time

      const isPaused = isHoveredRef.current || time < pauseUntilRef.current

      if (!isPaused) {
        const half = track.scrollWidth / 2
        track.scrollLeft += (SCROLL_SPEED_PX_PER_SEC * delta) / 1000
        if (track.scrollLeft >= half) {
          track.scrollLeft -= half
        }
      }

      frameId = requestAnimationFrame(step)
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
  }, [])

  const navigate = (direction: 1 | -1) => {
    const track = trackRef.current
    if (!track) return

    pauseUntilRef.current = performance.now() + MANUAL_NAV_PAUSE_MS

    const half = track.scrollWidth / 2
    const amount = track.clientWidth * 0.8 * direction

    let target = track.scrollLeft + amount
    if (target < 0) target += half
    if (target >= half) target -= half

    track.scrollTo({ left: target, behavior: "smooth" })
  }

  return (
    <div
      className={cn("group/ticker relative w-full", className)}
      onMouseEnter={() => {
        isHoveredRef.current = true
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false
      }}
    >
      <div
        ref={trackRef}
        className="scrollbar-hide flex w-full items-stretch gap-20 overflow-x-auto [&>*]:shrink-0"
      >
        {withPrefixedKeys(children, "a")}
        {withPrefixedKeys(children, "b")}
      </div>

      <IconButton
        aria-label="Previous"
        icon={<ChevronLeft className="h-20 w-20" aria-hidden="true" />}
        onClick={() => navigate(-1)}
        className="absolute left-4 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 bg-surface-primary opacity-0 shadow-md transition-opacity duration-200 group-hover/ticker:opacity-100 md:flex"
      />
      <IconButton
        aria-label="Next"
        icon={<ChevronRight className="h-20 w-20" aria-hidden="true" />}
        onClick={() => navigate(1)}
        className="absolute right-4 top-1/2 hidden -translate-y-1/2 translate-x-1/2 bg-surface-primary opacity-0 shadow-md transition-opacity duration-200 group-hover/ticker:opacity-100 md:flex"
      />
    </div>
  )
}
