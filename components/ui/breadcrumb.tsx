import * as React from "react"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"

export type BreadcrumbItem = {
  label: string
  href?: string
}

type BreadcrumbProps = {
  items: BreadcrumbItem[]
  className?: string
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  if (items.length === 0) {
    return null
  }

  return (
    <nav aria-label="Breadcrumb" className={cn("flex w-full items-center gap-4", className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1

        return (
          <React.Fragment key={`${item.label}-${index}`}>
            {index > 0 ? (
              <ChevronRight
                className="h-20 w-20 shrink-0 text-text-primary"
                aria-hidden="true"
              />
            ) : null}

            {item.href && !isLast ? (
              <a
                href={item.href}
                className="shrink-0 whitespace-nowrap text-body-md text-text-primary"
              >
                {item.label}
              </a>
            ) : (
              <span
                className={cn(
                  "min-w-0 text-body-md font-light text-text-secondary",
                  isLast ? "truncate" : "shrink-0 whitespace-nowrap"
                )}
                aria-current={isLast ? "page" : undefined}
              >
                {item.label}
              </span>
            )}
          </React.Fragment>
        )
      })}
    </nav>
  )
}
