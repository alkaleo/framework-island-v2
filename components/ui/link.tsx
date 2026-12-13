"use client"

import * as React from "react"
import { trackCtaClick } from "@/lib/analytics"
import { cn } from "@/lib/utils"

type LinkProps = {
  size?: "normal" | "small"
  tone?: "default" | "accent"
  iconLeft?: React.ReactNode
  iconRight?: React.ReactNode
  disabled?: boolean
  className?: string
  children: React.ReactNode
  /** When set (with ctaLocation), clicks push a cta_click event to window.dataLayer. */
  ctaName?: string
  ctaLocation?: string
} & React.AnchorHTMLAttributes<HTMLAnchorElement>

export function Link({
  size = "normal",
  tone = "default",
  iconLeft,
  iconRight,
  disabled = false,
  className,
  children,
  href,
  ctaName,
  ctaLocation,
  onClick,
  ...props
}: LinkProps) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (ctaName && ctaLocation) {
      trackCtaClick(ctaName, ctaLocation)
    }
    onClick?.(event)
  }

  const base = "group inline-flex items-center gap-8 transition-colors"

  const sizes = {
    normal: "text-body-md",
    small: "text-body-sm",
  }

  const tones = {
    default: "text-text-secondary hover:text-text-primary",
    accent: "text-brand-secondary hover:text-text-primary",
  }

  const disabledStyles = "pointer-events-none opacity-50"

  const iconBase =
    "flex h-20 w-20 items-center justify-center transition-[color,transform] duration-300 ease-out motion-reduce:transition-none motion-reduce:transform-none"

  const iconTone =
    tone === "accent" ? "text-brand-secondary" : "text-text-secondary"

  return (
    <a
      className={cn(
        base,
        sizes[size],
        tones[tone],
        disabled ? disabledStyles : undefined,
        className
      )}
      aria-disabled={disabled}
      href={disabled ? undefined : href}
      tabIndex={disabled ? -1 : props.tabIndex}
      {...props}
      onClick={handleClick}
    >
      {iconLeft ? (
        <span
          className={cn(
            iconBase,
            iconTone,
            !disabled
              ? "group-hover:-translate-x-4 group-hover:text-brand-secondary"
              : undefined
          )}
        >
          {iconLeft}
        </span>
      ) : null}

      {children}

      {iconRight ? (
        <span
          className={cn(
            iconBase,
            iconTone,
            !disabled
              ? "group-hover:translate-x-2 group-hover:text-brand-secondary"
              : undefined
          )}
        >
          {iconRight}
        </span>
      ) : null}
    </a>
  )
}

export { Link as TextLink }