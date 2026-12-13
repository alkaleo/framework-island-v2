"use client"

import * as React from "react"
import { createPortal } from "react-dom"

import { cn } from "@/lib/utils"

import { DropdownItem } from "./dropdown-item"

export type DropdownListItem = {
  label: string
  value: string
  disabled?: boolean
}

export type DropdownListProps = {
  open: boolean
  items: DropdownListItem[]
  selectedValue?: string
  onSelect?: (value: string) => void
  onOpenChange?: (open: boolean) => void
  className?: string
  drawerTitle?: string
  id?: string
}

function subscribeMobileViewport(callback: () => void) {
  if (typeof window === "undefined") return () => {}
  const mq = window.matchMedia("(max-width: 767px)")
  mq.addEventListener("change", callback)
  return () => mq.removeEventListener("change", callback)
}

function getMobileViewportSnapshot() {
  if (typeof window === "undefined") return false
  return window.matchMedia("(max-width: 767px)").matches
}

function getServerMobileViewportSnapshot() {
  return false
}

function useIsMobileViewport() {
  return React.useSyncExternalStore(
    subscribeMobileViewport,
    getMobileViewportSnapshot,
    getServerMobileViewportSnapshot
  )
}

export { useIsMobileViewport }

function useDrawerEntered(active: boolean) {
  const [entered, setEntered] = React.useState(false)

  React.useEffect(() => {
    if (!active) {
      const id = requestAnimationFrame(() => {
        setEntered(false)
      })
      return () => cancelAnimationFrame(id)
    }

    const id = requestAnimationFrame(() => {
      requestAnimationFrame(() => setEntered(true))
    })

    return () => cancelAnimationFrame(id)
  }, [active])

  return entered
}

function renderItems(
  items: DropdownListItem[],
  selectedValue: string | undefined,
  onItemSelect: (value: string) => void
) {
  return items.map((item) => (
    <DropdownItem
      key={item.value}
      label={item.label}
      disabled={item.disabled}
      selected={item.value === selectedValue}
      onSelect={
        item.disabled ? undefined : () => onItemSelect(item.value)
      }
      className="rounded-none"
    />
  ))
}

export function DropdownList({
  open,
  items,
  selectedValue,
  onSelect,
  onOpenChange,
  className,
  drawerTitle,
  id: listboxDomId,
}: DropdownListProps) {
  const titleId = React.useId()
  const isMobile = useIsMobileViewport()
  const drawerEntered = useDrawerEntered(open && isMobile)

  React.useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault()
        onOpenChange?.(false)
      }
    }

    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [open, onOpenChange])

  const handleSelect = (value: string) => {
    onSelect?.(value)
    onOpenChange?.(false)
  }

  const desktopList =
    open && !isMobile ? (
      <div className={cn("w-full", className)}>
        <div
          role="listbox"
          id={listboxDomId}
          aria-label={drawerTitle || "Options"}
          className="flex w-full min-w-0 flex-col overflow-hidden rounded-xxs bg-surface-primary shadow-md"
        >
          <div className="flex flex-col">
            {renderItems(items, selectedValue, handleSelect)}
          </div>
        </div>
      </div>
    ) : null

  const mobileDrawer =
    open && isMobile && typeof document !== "undefined"
      ? createPortal(
          <div className="fixed inset-0 z-50" role="presentation">
            <button
              type="button"
              className="absolute inset-0 bg-text-primary opacity-20 transition-opacity"
              aria-label="Close menu"
              onClick={() => onOpenChange?.(false)}
            />
            <div
              className={cn(
                "absolute bottom-0 left-0 right-0 max-h-560 rounded-t-sm bg-surface-primary transition-transform duration-200 ease-out",
                drawerEntered ? "translate-y-0" : "translate-y-full"
              )}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                role="listbox"
                id={listboxDomId}
                {...(drawerTitle
                  ? { "aria-labelledby": titleId }
                  : { "aria-label": "Options" })}
                className="flex max-h-560 min-h-0 flex-col overflow-y-auto bg-surface-primary pb-40 pt-8"
              >
                <div
                  className="mx-auto h-4 w-48 shrink-0 rounded-full bg-border"
                  aria-hidden={true}
                />
                {drawerTitle ? (
                  <h2
                    id={titleId}
                    className="px-20 pb-8 pt-16 text-h4 text-text-primary"
                  >
                    {drawerTitle}
                  </h2>
                ) : null}
                <div className="flex flex-col px-8">
                  {renderItems(items, selectedValue, handleSelect)}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null

  return (
    <>
      {desktopList}
      {mobileDrawer}
    </>
  )
}
