"use client"

import { useCallback, useRef, useState } from "react"
import { Check, X } from "lucide-react"

import { cn } from "@/lib/utils"

type ComparisonRow = {
  oldDesktop: string
  newDesktop: string
  oldMobile?: string
  newMobile?: string
}

type ComparisonV2Props = {
  className?: string
}

const comparisonRows: ComparisonRow[] = [
  {
    oldDesktop: "Headcount-led growth",
    newDesktop: "Outcome-led growth",
  },
  {
    oldDesktop: "Knowledge trapped in people",
    newDesktop: "Knowledge captured",
  },
  {
    oldDesktop: "Software built only for humans",
    newDesktop: "Software built for humans and AI",
  },
  {
    oldDesktop: "Manual coordination everywhere",
    newDesktop: "Increasingly autonomous operations",
  },
]

export function ComparisonV2({ className }: ComparisonV2Props) {
  const trackRef = useRef<HTMLDivElement>(null)
  const [split, setSplit] = useState(50)
  const [isDragging, setIsDragging] = useState(false)

  const updateSplit = useCallback((clientX: number) => {
    const track = trackRef.current
    if (!track) return
    const rect = track.getBoundingClientRect()
    const next = ((clientX - rect.left) / rect.width) * 100
    setSplit(Math.min(92, Math.max(8, next)))
  }, [])

  const handlePointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId)
    setIsDragging(true)
    updateSplit(event.clientX)
  }

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (!isDragging) return
    updateSplit(event.clientX)
  }

  const handlePointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    setIsDragging(false)
  }

  return (
    <section className={cn("w-full px-20 py-48 md:px-60 md:py-120", className)}>
      <div className="flex flex-col gap-24 md:gap-40">
        <div className="flex flex-col gap-12 md:gap-20">
          <p className="text-body-md text-brand-primary">The future</p>

          <div className="flex flex-col gap-8">
            <h2 className="text-h2">The shape of a company is changing</h2>
            <p className="text-body-lg text-text-secondary">
              For decades, companies scaled by adding people. The next generation
              of companies will scale through systems, automation, and accumulated
              intelligence
            </p>
          </div>
        </div>

        <div
          ref={trackRef}
          className="relative overflow-hidden rounded-md border border-border bg-surface-secondary md:rounded-lg"
        >
          <div className="grid grid-cols-2 gap-16 px-20 py-20 md:px-32 md:py-28">
            <h3 className="text-h3 text-brand-secondary">Old way</h3>
            <h3 className="text-h3 text-brand-primary">New way</h3>
          </div>

          <div className="relative">
            {/* Old layer — full width, clipped by split */}
            <div
              className="overflow-hidden border-t border-border transition-[clip-path] duration-75 ease-out"
              style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}
            >
              {comparisonRows.map((row) => (
                <div
                  key={`old-${row.oldDesktop}`}
                  className="border-t border-border px-20 py-20 md:px-32 md:py-24"
                >
                  <ComparisonCell
                    tone="old"
                    desktopText={row.oldDesktop}
                    mobileText={row.oldMobile}
                    icon={
                      <X className="h-12 w-12" strokeWidth={2.5} aria-hidden="true" />
                    }
                  />
                </div>
              ))}
            </div>

            {/* New layer — overlaid, revealed from split */}
            <div
              className="absolute inset-0 overflow-hidden border-t border-border bg-surface-primary/95 transition-[clip-path] duration-75 ease-out"
              style={{ clipPath: `inset(0 0 0 ${split}%)` }}
            >
              {comparisonRows.map((row) => (
                <div
                  key={`new-${row.newDesktop}`}
                  className="border-t border-border px-20 py-20 md:px-32 md:py-24"
                >
                  <ComparisonCell
                    tone="new"
                    desktopText={row.newDesktop}
                    mobileText={row.newMobile}
                    icon={
                      <Check
                        className="h-12 w-12"
                        strokeWidth={2.5}
                        aria-hidden="true"
                      />
                    }
                  />
                </div>
              ))}
            </div>

            {/* Draggable handle */}
            <button
              type="button"
              aria-label="Drag to compare old way and new way"
              aria-valuemin={8}
              aria-valuemax={92}
              aria-valuenow={Math.round(split)}
              className="absolute bottom-0 top-0 z-10 flex w-32 -translate-x-1/2 cursor-ew-resize touch-none flex-col items-center justify-center gap-8 border-0 bg-transparent p-0"
              style={{ left: `${split}%` }}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <span className="h-full w-2 rounded-full bg-brand-primary/30" />
              <span className="absolute flex h-40 w-40 items-center justify-center rounded-full border border-border bg-surface-primary shadow-md">
                <span className="flex gap-4">
                  <span className="h-16 w-2 rounded-full bg-brand-secondary" />
                  <span className="h-16 w-2 rounded-full bg-brand-primary" />
                </span>
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ComparisonCell({
  desktopText,
  mobileText,
  icon,
  tone,
}: {
  desktopText: string
  mobileText?: string
  icon: React.ReactNode
  tone: "old" | "new"
}) {
  return (
    <div className="flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-16">
      <div
        aria-hidden="true"
        className={cn(
          "flex h-28 w-28 shrink-0 items-center justify-center rounded-full text-surface-primary",
          tone === "old" ? "bg-brand-secondary" : "bg-brand-primary"
        )}
      >
        {icon}
      </div>

      <p className="text-body-lg text-text-secondary">
        <span className="md:hidden">{mobileText ?? desktopText}</span>
        <span className="hidden md:inline">{desktopText}</span>
      </p>
    </div>
  )
}
