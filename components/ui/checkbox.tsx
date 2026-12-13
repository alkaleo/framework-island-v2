import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

export type CheckboxProps = React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, disabled, ...props }, ref) => {
    return (
      <span
        className={cn(
          "relative inline-flex h-20 w-20 shrink-0",
          disabled ? "cursor-not-allowed" : "cursor-pointer",
          className
        )}
      >
        <input
          ref={ref}
          type="checkbox"
          disabled={disabled}
          className="peer absolute inset-0 z-10 h-full w-full cursor-inherit appearance-none opacity-0 disabled:cursor-not-allowed"
          {...props}
        />
        <span
          aria-hidden={true}
          className={cn(
            "pointer-events-none absolute inset-0 rounded-4 border border-solid bg-surface-secondary transition-colors duration-200 ease-out",
            "border-border",
            "peer-enabled:peer-not-checked:peer-hover:border-text-primary",
            "peer-checked:border-text-primary peer-checked:bg-text-primary",
            "peer-disabled:border-surface-secondary peer-disabled:bg-surface-secondary",
            "peer-disabled:peer-checked:border-surface-secondary peer-disabled:peer-checked:bg-surface-secondary",
            "peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-8 peer-focus-visible:outline-brand-primary"
          )}
        />
        <Check
          aria-hidden={true}
          className={cn(
            "pointer-events-none absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 text-surface-primary opacity-0 transition-opacity duration-200 ease-out",
            "peer-checked:opacity-100",
            "peer-disabled:peer-checked:text-border"
          )}
          strokeWidth={2.5}
        />
      </span>
    )
  }
)

Checkbox.displayName = "Checkbox"
