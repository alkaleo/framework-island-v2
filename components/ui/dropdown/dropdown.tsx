"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

import { DropdownList, useIsMobileViewport } from "./dropdown-list"

export type DropdownOption = {
  label: string
  value: string
  disabled?: boolean
}

export type DropdownProps = {
  label?: string
  placeholder?: string
  value?: string
  defaultValue?: string
  options: DropdownOption[]
  onChange?: (value: string) => void
  disabled?: boolean
  error?: string
  helperText?: string
  className?: string
  triggerClassName?: string
  listClassName?: string
  drawerTitle?: string
}

export function Dropdown({
  label,
  placeholder,
  value: valueProp,
  defaultValue,
  options,
  onChange,
  disabled = false,
  error,
  helperText,
  className,
  triggerClassName,
  listClassName,
  drawerTitle,
}: DropdownProps) {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const triggerId = React.useId()
  const listboxId = React.useId()
  const hintId = React.useId()
  const errorId = React.useId()

  const [open, setOpen] = React.useState(false)
  const [internalValue, setInternalValue] = React.useState(
    () => defaultValue ?? ""
  )

  const isControlled = valueProp !== undefined
  const currentValue = isControlled ? valueProp : internalValue
  const isMobile = useIsMobileViewport()
  const hasError = Boolean(error?.trim())
  const listOpen = open && !disabled

  const selectedOption = options.find((option) => option.value === currentValue)
  const hasMatchingValue = options.some((option) => option.value === currentValue)
  const showPlaceholderStyle =
    currentValue === "" || currentValue === undefined || !hasMatchingValue

  const describedBy =
    [helperText && !hasError ? hintId : undefined, hasError ? errorId : undefined]
      .filter(Boolean)
      .join(" ") || undefined

  React.useEffect(() => {
    if (!listOpen || isMobile) return

    const onPointerDown = (event: PointerEvent) => {
      const root = rootRef.current
      const target = event.target as Node | null
      if (!root || !target || root.contains(target)) return
      setOpen(false)
    }

    document.addEventListener("pointerdown", onPointerDown, true)
    return () => document.removeEventListener("pointerdown", onPointerDown, true)
  }, [listOpen, isMobile])

  const handleSelect = (next: string) => {
    if (!isControlled) {
      setInternalValue(next)
    }
    onChange?.(next)
  }

  const toggleOpen = () => {
    if (disabled) return
    setOpen((previous) => !previous)
  }

  const displayText =
    selectedOption?.label ??
    placeholder ??
    ""

  return (
    <div
      ref={rootRef}
      className={cn(
        "flex w-full flex-col gap-12",
        disabled ? "opacity-40" : undefined,
        className
      )}
    >
      {label ? (
        <label
          htmlFor={triggerId}
          className="text-body-md text-text-secondary"
        >
          {label}
        </label>
      ) : null}

      <div className="relative w-full">
        <button
          id={triggerId}
          type="button"
          disabled={disabled}
          aria-haspopup="listbox"
          aria-expanded={listOpen}
          aria-controls={listboxId}
          aria-describedby={describedBy}
          {...(!label
            ? { "aria-label": placeholder ?? "Select" }
            : {})}
          onClick={toggleOpen}
          className={cn(
            "flex h-48 w-full items-center gap-8 border border-solid bg-surface-secondary px-16 py-12 text-left transition-colors rounded-xxs outline-none focus-visible:border-text-primary",
            disabled
              ? "cursor-not-allowed border-border"
              : hasError
                ? "border-brand-secondary hover:border-text-primary focus-visible:border-text-primary"
                : listOpen
                  ? "border-text-primary"
                  : "border-border hover:border-text-primary",
            triggerClassName
          )}
        >
          <span
            className={cn(
              "min-w-0 flex-1 truncate text-body-md",
              showPlaceholderStyle
                ? "text-text-secondary"
                : "text-text-primary",
              disabled ? "text-border" : undefined
            )}
          >
            {displayText === "" ? "\u00A0" : displayText}
          </span>
          <ChevronDown
            className={cn(
              "h-20 w-20 shrink-0 text-text-primary transition-transform duration-200 ease-out",
              listOpen ? "rotate-180" : undefined,
              disabled ? "text-border" : undefined
            )}
            aria-hidden={true}
          />
        </button>

        <DropdownList
          id={listboxId}
          open={listOpen}
          items={options}
          selectedValue={currentValue}
          onSelect={handleSelect}
          onOpenChange={setOpen}
          drawerTitle={drawerTitle ?? label}
          className={cn(
            "absolute left-0 right-0 top-full z-30 mt-4 hidden w-full md:block",
            listClassName
          )}
        />
      </div>

      {helperText && !hasError ? (
        <p id={hintId} className="text-body-sm text-text-secondary">
          {helperText}
        </p>
      ) : null}

      {hasError ? (
        <p id={errorId} className="text-body-sm text-brand-secondary">
          {error}
        </p>
      ) : null}
    </div>
  )
}
