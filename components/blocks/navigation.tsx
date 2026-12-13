"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { IconButton } from "@/components/ui/icon-button"
import { TextLink } from "@/components/ui/link"
import { cn } from "@/lib/utils"

type NavigationItem = {
  label: string
  href: string
}

type NavigationProps = {
  className?: string
}

const defaultNavigationItems: NavigationItem[] = [
  { label: "home", href: "/" },
  { label: "ventures", href: "/ventures" },
  { label: "groundwork", href: "/groundwork" },
  { label: "company", href: "/company" },
  { label: "resources", href: "/resources" },
]

const groundworkNavigationItems: NavigationItem[] = [
  { label: "framework island", href: "/" },
  { label: "ventures", href: "/ventures" },
  { label: "groundwork", href: "/groundwork" },
  { label: "company", href: "/company" },
]

const defaultLogo = {
  src: "/logo.svg",
  href: "/",
  alt: "Framework Island",
  ariaLabel: "Framework Island home",
  width: 136,
  height: 32,
} as const

const groundworkLogo = {
  src: "/logoGroundwork.svg",
  href: "/groundwork",
  alt: "Groundwork",
  ariaLabel: "Groundwork home",
  width: 150,
  height: 32,
} as const

const mobileMenuImage = {
  src: "/images/hero/hero-city.webp",
  alt: "",
} as const

export function Navigation({ className }: NavigationProps) {
  const pathname = usePathname()
  const isGroundwork = pathname === "/groundwork"
  const navigationItems = isGroundwork
    ? groundworkNavigationItems
    : defaultNavigationItems
  const logo = isGroundwork ? groundworkLogo : defaultLogo

  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const mobileMenuPanelId = React.useId()

  const closeMobileMenu = React.useCallback(() => {
    setMobileMenuOpen(false)
  }, [])

  const toggleMobileMenu = React.useCallback(() => {
    setMobileMenuOpen((current) => !current)
  }, [])

  React.useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  React.useEffect(() => {
    const image = new window.Image()
    image.src = mobileMenuImage.src
  }, [])

  React.useEffect(() => {
    if (!mobileMenuOpen) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        closeMobileMenu()
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [closeMobileMenu, mobileMenuOpen])

  React.useEffect(() => {
    if (!mobileMenuOpen) return

    const scrollY = window.scrollY
    const previousOverflow = document.body.style.overflow
    const previousPosition = document.body.style.position
    const previousTop = document.body.style.top
    const previousWidth = document.body.style.width

    document.body.style.overflow = "hidden"
    document.body.style.position = "fixed"
    document.body.style.top = `-${scrollY}px`
    document.body.style.width = "100%"

    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.position = previousPosition
      document.body.style.top = previousTop
      document.body.style.width = previousWidth
      window.scrollTo({ top: scrollY, behavior: "auto" })
    }
  }, [mobileMenuOpen])

  return (
    <div className={cn("relative min-h-72 lg:min-h-80", className)}>
      <nav aria-label="Primary navigation" className="w-full bg-surface-primary">
        <div className="relative z-20 flex w-full shrink-0 items-center justify-between gap-16 bg-surface-primary px-20 py-16 lg:h-80 lg:px-60 lg:py-0">
          <Link href={logo.href} aria-label={logo.ariaLabel} className="shrink-0">
            <Image
              src={logo.src}
              alt={logo.alt}
              width={logo.width}
              height={logo.height}
              className="h-32 w-auto"
              priority
            />
          </Link>

          <div className="hidden lg:absolute lg:left-1/2 lg:top-1/2 lg:flex lg:-translate-x-1/2 lg:-translate-y-1/2 lg:items-center lg:gap-64">
            {navigationItems.map((item) => (
              <TextLink
                key={item.href}
                href={item.href}
                size="small"
                aria-label={`Go to ${item.label}`}
              >
                {item.label}
              </TextLink>
            ))}
          </div>

          <div className="hidden lg:absolute lg:right-60 lg:top-1/2 lg:flex lg:-translate-y-1/2">
            <Button
              href="/contact"
              size="small"
              variant="fill"
              aria-label="Get in touch"
              ctaName="contact"
              ctaLocation="navigation_desktop"
            >
              Get in Touch
            </Button>
          </div>

          <IconButton
            type="button"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls={mobileMenuPanelId}
            tone="default"
            icon={
              mobileMenuOpen ? (
                <X className="h-20 w-20" aria-hidden="true" />
              ) : (
                <Menu className="h-20 w-20" aria-hidden="true" />
              )
            }
            className="lg:hidden"
            onClick={toggleMobileMenu}
          />
        </div>

        <div
          id={mobileMenuPanelId}
          role="dialog"
          aria-modal={mobileMenuOpen}
          aria-hidden={!mobileMenuOpen}
          aria-label="Mobile menu"
          className={cn(
            "fixed inset-x-0 bottom-0 top-72 z-10 overflow-hidden bg-surface-primary transition-[opacity,visibility] duration-300 ease-out lg:hidden",
            mobileMenuOpen
              ? "visible pointer-events-auto opacity-100"
              : "invisible pointer-events-none opacity-0"
          )}
        >
          <button
            type="button"
            aria-label="Close menu"
            tabIndex={mobileMenuOpen ? 0 : -1}
            className={cn(
              "absolute inset-0 bg-surface-primary transition-opacity duration-300 ease-out",
              mobileMenuOpen ? "opacity-100" : "opacity-0"
            )}
            onClick={closeMobileMenu}
          />

          <div
            className={cn(
              "relative z-10 flex h-full min-h-0 flex-col px-20 pb-220 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              mobileMenuOpen
                ? "translate-y-0 opacity-100"
                : "-translate-y-3 opacity-0"
            )}
          >
            <nav aria-label="Mobile menu links" className="flex flex-col items-center gap-32 pt-40">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  tabIndex={mobileMenuOpen ? 0 : -1}
                  className="cursor-pointer text-center text-h3 text-text-secondary transition-colors hover:text-text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand-primary"
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            <div className="mt-48 w-full shrink-0">
              <Button
                href="/contact"
                size="large"
                variant="fill"
                className="w-full"
                tabIndex={mobileMenuOpen ? 0 : -1}
                onClick={closeMobileMenu}
                ctaName="contact"
                ctaLocation="navigation_mobile"
              >
                Get in Touch
              </Button>
            </div>
          </div>

          <div
            className={cn(
              "pointer-events-none absolute inset-x-0 bottom-20 h-200 overflow-hidden transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
              mobileMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
            )}
          >
            <Image
              src={mobileMenuImage.src}
              alt={mobileMenuImage.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-bottom"
            />
          </div>
        </div>
      </nav>
    </div>
  )
}
