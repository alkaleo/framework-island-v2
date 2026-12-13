import Link from "next/link"

import { cn } from "@/lib/utils"

type PreviewBannerProps = {
  className?: string
}

export function PreviewBanner({ className }: PreviewBannerProps) {
  return (
    <div
      className={cn(
        "border-b border-border bg-surface-secondary px-20 py-12 md:px-40",
        className
      )}
    >
      <div className="mx-auto flex max-w-1600 flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <p className="text-body-sm text-text-secondary">
          <span className="font-normal text-brand-primary">Preview</span> — Agent
          network hero, morphing (re) text, interactive comparison, connected roles.
        </p>

        <div className="flex shrink-0 items-center gap-16">
          <Link
            href="/"
            className="text-body-sm text-text-secondary underline-offset-4 hover:text-brand-primary hover:underline"
          >
            Original homepage
          </Link>
          <span className="text-body-sm text-brand-primary">Homepage v2</span>
        </div>
      </div>
    </div>
  )
}
