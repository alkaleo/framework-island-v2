"use client"

import * as React from "react"
import NextLink from "next/link"

import { trackCtaClick } from "@/lib/analytics"
import { cn } from "@/lib/utils"

type ButtonBaseProps = {
  size?: "small" | "large"
  variant?: "fill" | "stroke" | "strokeAccent"
  disabled?: boolean
  className?: string
  children: React.ReactNode
  /** When set (with ctaLocation), clicks push a cta_click event to window.dataLayer. */
  ctaName?: string
  ctaLocation?: string
}

type ButtonAsButtonProps = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    href?: undefined
  }

type ButtonAsLinkProps = ButtonBaseProps &
  Omit<React.ComponentProps<typeof NextLink>, keyof ButtonBaseProps | "children"> & {
    href: string
  }

export type ButtonProps = ButtonAsButtonProps | ButtonAsLinkProps

const base =
  "inline-flex items-center justify-center rounded-full font-normal transition-all duration-200 ease-out cursor-pointer w-fit shrink-0 disabled:pointer-events-none disabled:cursor-not-allowed"

const sizes = {
  small: "h-36 px-20 py-8 text-body-sm",
  large: "h-48 px-24 py-12 text-body-md",
}

const variants = {
  fill:
    "relative isolate overflow-hidden bg-text-primary text-surface-primary before:absolute before:inset-y-0 before:left-[-40%] before:z-0 before:h-full before:w-[180%] before:-translate-x-full before:skew-x-[30deg] before:bg-brand-secondary before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.3,1,0.8,1)] hover:before:translate-x-0 active:scale-95 disabled:bg-border disabled:text-surface-primary disabled:before:hidden disabled:active:scale-100",
  stroke:
    "bg-transparent border border-border text-text-primary hover:border-text-primary hover:bg-surface-secondary disabled:border-border disabled:text-border",
  strokeAccent:
    "relative isolate overflow-hidden border border-brand-secondary bg-transparent text-surface-primary before:absolute before:inset-y-0 before:left-[-40%] before:z-0 before:h-full before:w-[180%] before:-translate-x-full before:skew-x-[30deg] before:bg-brand-secondary before:transition-transform before:duration-500 before:ease-[cubic-bezier(0.3,1,0.8,1)] hover:text-surface-primary hover:before:translate-x-0 active:scale-95 disabled:border-border disabled:text-border disabled:before:hidden disabled:active:scale-100",
}

function ButtonContent({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative z-10 inline-flex items-center justify-center">
      {children}
    </span>
  )
}

export function Button({
  size = "small",
  variant = "fill",
  disabled = false,
  className,
  children,
  href,
  ctaName,
  ctaLocation,
  ...props
}: ButtonProps) {
  const classes = cn(base, sizes[size], variants[variant], className)

  const handleTrackedClick = <T extends Element>(
    onClick?: (event: React.MouseEvent<T>) => void
  ) => {
    if (!ctaName || !ctaLocation) return onClick

    return (event: React.MouseEvent<T>) => {
      trackCtaClick(ctaName, ctaLocation)
      onClick?.(event)
    }
  }

  if (href) {
    const linkProps = props as Omit<ButtonAsLinkProps, keyof ButtonBaseProps | "href">

    if (disabled) {
      return (
        <span
          className={cn(classes, "pointer-events-none")}
          aria-disabled={true}
          {...(linkProps as React.HTMLAttributes<HTMLSpanElement>)}
        >
          <ButtonContent>{children}</ButtonContent>
        </span>
      )
    }

    return (
      <NextLink
        href={href}
        className={classes}
        {...linkProps}
        onClick={handleTrackedClick(linkProps.onClick)}
      >
        <ButtonContent>{children}</ButtonContent>
      </NextLink>
    )
  }

  const buttonProps = props as React.ButtonHTMLAttributes<HTMLButtonElement>

  return (
    <button
      className={classes}
      disabled={disabled}
      {...buttonProps}
      onClick={handleTrackedClick(buttonProps.onClick)}
    >
      <ButtonContent>{children}</ButtonContent>
    </button>
  )
}
