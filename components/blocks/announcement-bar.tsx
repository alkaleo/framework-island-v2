"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { trackCtaClick } from "@/lib/analytics"
import { cn } from "@/lib/utils"

type AnnouncementBarProps = {
  className?: string
}

export function AnnouncementBar({ className }: AnnouncementBarProps) {
  return (
    <Link
      href="/groundwork"
      onClick={() => trackCtaClick("groundwork", "homepage_announcement_bar")}
      className={cn(
        "group flex w-full items-center justify-center gap-8 bg-brand-primary px-20 py-12 text-center text-body-sm text-surface-primary transition-colors hover:bg-brand-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-surface-primary",
        className
      )}
    >
      <span>Check out Groundwork</span>
      <ArrowRight
        className="h-16 w-16 shrink-0 transition-transform group-hover:translate-x-2"
        aria-hidden="true"
      />
    </Link>
  )
}
