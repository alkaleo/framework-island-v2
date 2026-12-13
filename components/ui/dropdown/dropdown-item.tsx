import * as React from "react"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

type DropdownItemBaseProps = {
  selected?: boolean
  disabled?: boolean
  onSelect?: () => void
  className?: string
}

type DropdownItemWithChildren = DropdownItemBaseProps & {
  children: React.ReactNode
  label?: undefined
}

type DropdownItemWithLabel = DropdownItemBaseProps & {
  label: string
  children?: undefined
}

export type DropdownItemProps = DropdownItemWithChildren | DropdownItemWithLabel

export function DropdownItem(props: DropdownItemProps) {
  const {
    selected = false,
    disabled = false,
    onSelect,
    className,
  } = props

  const content = "children" in props ? props.children : props.label

  const handleClick = () => {
    if (disabled) return
    onSelect?.()
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault()
      onSelect?.()
    }
  }

  return (
    <div
      role="option"
      aria-selected={selected}
      aria-disabled={disabled ? true : undefined}
      tabIndex={-1}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        "flex h-48 w-full shrink-0 items-center gap-8 rounded-xs px-16 py-12 text-body-md transition-colors",
        disabled
          ? "cursor-not-allowed bg-surface-primary text-border pointer-events-none"
          : selected
            ? "cursor-pointer bg-surface-primary text-text-primary hover:bg-surface-secondary"
            : "cursor-pointer bg-surface-primary text-text-secondary hover:bg-surface-secondary hover:text-text-primary"
      )}
    >
      <span className="min-w-0 flex-1 text-left">{content}</span>
      {selected && !disabled ? (
        <Check
          className="h-20 w-20 shrink-0 text-text-primary"
          aria-hidden={true}
        />
      ) : null}
    </div>
  )
}
