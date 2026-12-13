"use client"

import { useEffect, useState } from "react"

import { cn } from "@/lib/utils"

const WORDS = ["build", "structure", "invent", "operate", "scale"] as const

type MorphingReProps = {
  className?: string
}

export function MorphingRe({ className }: MorphingReProps) {
  const [index, setIndex] = useState(0)
  const [motionEnabled, setMotionEnabled] = useState(true)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setMotionEnabled(!media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    if (!motionEnabled) return
    const id = window.setInterval(() => {
      setIndex((current) => (current + 1) % WORDS.length)
    }, 2600)
    return () => window.clearInterval(id)
  }, [motionEnabled])

  const word = motionEnabled ? WORDS[index] : "build"

  return (
    <span className={cn("text-brand-secondary", className)}>
      (re)
      <span
        className="inline-block min-w-[11ch] text-left transition-opacity duration-300"
        aria-live="polite"
      >
        {word}
      </span>
    </span>
  )
}
