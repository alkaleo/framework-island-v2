"use client"

import { useEffect, useMemo, useRef, useState } from "react"

import { cn } from "@/lib/utils"

export type StatsCardProps = {
  value: string
  title: string
  description: string
  className?: string
}

function parseStatValue(value: string) {
  const match = value.trim().match(/^([^0-9]*)([\d,.]+)(.*)$/)

  if (!match) {
    return {
      number: null,
      prefix: "",
      suffix: "",
      decimals: 0,
      original: value,
    }
  }

  const prefix = match[1] ?? ""
  const rawNumber = match[2]
  const suffix = match[3] ?? ""

  const normalizedNumber = rawNumber.replace(/,/g, "")
  const number = Number(normalizedNumber)

  const decimals = normalizedNumber.includes(".")
    ? normalizedNumber.split(".")[1]?.length ?? 0
    : 0

  return {
    number: Number.isNaN(number) ? null : number,
    prefix,
    suffix,
    decimals,
    original: value,
  }
}

function formatNumber(value: number, decimals: number) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)
}

export function StatsCard({
  value,
  title,
  description,
  className,
}: StatsCardProps) {
  const ref = useRef<HTMLElement | null>(null)
  const [hasStarted, setHasStarted] = useState(false)
  const [displayValue, setDisplayValue] = useState(0)

  const parsedValue = useMemo(() => parseStatValue(value), [value])

  useEffect(() => {
    if (!ref.current || parsedValue.number === null) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasStarted(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.35,
      }
    )

    observer.observe(ref.current)

    return () => observer.disconnect()
  }, [parsedValue.number])

  useEffect(() => {
    if (!hasStarted || parsedValue.number === null) return

    const duration = 1200
    const startTime = performance.now()

    function animate(currentTime: number) {
      if (parsedValue.number === null) return

      const elapsed = currentTime - startTime
      const progress = Math.min(elapsed / duration, 1)

      const easedProgress = 1 - Math.pow(1 - progress, 3)
      const nextValue = parsedValue.number * easedProgress

      setDisplayValue(nextValue)

      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    const frame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(frame)
  }, [hasStarted, parsedValue.number])

  const renderedValue =
    parsedValue.number === null
      ? parsedValue.original
      : `${parsedValue.prefix}${formatNumber(
          displayValue,
          parsedValue.decimals
        )}${parsedValue.suffix}`

  return (
    <article
      ref={ref}
      className={cn(
        "flex w-full flex-col items-start gap-8 md:gap-16 md:pt-60",
        className
      )}
    >
      <div className="flex w-full flex-col items-start gap-8">
        <p className="font-extralight text-[64px] leading-64 tracking-[-0.64px] text-text-primary md:text-[80px] md:leading-80 md:tracking-[-0.8px]">
          {renderedValue}
        </p>

        <h4 className="w-full text-h4 text-brand-primary">{title}</h4>
      </div>

      <p className="w-full text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary">
        {description}
      </p>
    </article>
  )
}