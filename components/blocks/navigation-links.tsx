"use client"

import { ChevronDown } from "lucide-react"
import { useId, useRef, useState, useEffect } from "react"
import { TextLink } from "@/components/ui/link"
import { groups, home } from "@/lib/site-map"
import { cn } from "@/lib/utils"

type Item = { href: string; label: string }
type Menu = Item & { items?: readonly Item[] }
const standard: Menu[] = [home, ...groups]

export function NavigationLinks({ mobile, links = standard, onNavigate }: {
  mobile?: boolean
  links?: Menu[]
  onNavigate?: () => void
}) {
  const [active, setActive] = useState<string>()
  const root = useRef<HTMLDivElement>(null)
  const id = useId()
  const labelClass = mobile ? "text-h3" : "text-body-sm"

  useEffect(() => {
    if (!active) return
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setActive(undefined)
    }
    document.addEventListener("pointerdown", dismiss)
    return () => document.removeEventListener("pointerdown", dismiss)
  }, [active])

  function navigate() {
    setActive(undefined)
    onNavigate?.()
  }

  return (
    <div ref={root} className={cn("flex items-center", mobile ? "w-full flex-col gap-24" : "gap-32 xl:gap-64")}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setActive(undefined)
      }}
      onKeyDown={event => {
        if (event.key !== "Escape" || !active) return
        event.stopPropagation()
        root.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus()
        setActive(undefined)
      }}>
      {links.map(({ href, label, items }) => {
        if (!items) return (
          <TextLink size={mobile ? "normal" : "small"} key={href} href={href} onClick={navigate} className={mobile ? labelClass : undefined}>
            {label}
          </TextLink>
        )
        const expanded = active === href
        const panel = id + label
        const entries = items.some(item => item.href === href) ? items : [{ label: "Overview", href }, ...items]
        return (
          <div key={href} className="relative flex flex-col items-center">
            <button type="button" aria-expanded={expanded} aria-controls={panel}
              className={cn("flex cursor-pointer items-center gap-8 text-text-secondary hover:text-text-primary focus-visible:outline-brand-primary", labelClass)}
              onClick={() => setActive(expanded ? undefined : href)}>
              {label}
              <ChevronDown aria-hidden="true" className={cn("h-16 w-16", expanded ? "rotate-180" : undefined)} />
            </button>
            <div id={panel} hidden={!expanded}>
              <div className={cn("flex flex-col gap-16", mobile
                ? "items-center pt-20"
                : "absolute left-1/2 top-full mt-16 -translate-x-1/2 whitespace-nowrap rounded-sm border border-border bg-surface-primary p-24 shadow-md")}>
                {entries.map(item => (
                  <TextLink key={item.href} href={item.href} onClick={navigate}>{item.label}</TextLink>
                ))}
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
