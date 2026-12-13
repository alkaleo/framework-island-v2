"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ArrowRight, ArrowUpRight, ChevronDown } from "lucide-react"
import { useCallback, useId, useRef, useState, useEffect } from "react"
import { menu, type MenuItem } from "@/lib/menu"
import { cn } from "@/lib/utils"

function MenuPanel({ item, mobile, navigate }: {
  item: MenuItem
  mobile: boolean
  navigate: () => void
}) {
  const pathname = usePathname()
  const { columns, feature, href, label } = item
  const linkClass = "group/row flex items-center justify-between gap-8 rounded-xs px-12 py-8 text-body-md text-text-primary transition-colors hover:bg-surface-secondary hover:text-brand-primary focus-visible:outline-brand-primary aria-[current=page]:text-brand-primary"
  const arrow = <ArrowUpRight aria-hidden="true" className="h-16 w-16 shrink-0 text-brand-primary opacity-0 transition-opacity group-hover/row:opacity-100 group-focus-visible/row:opacity-100 group-aria-[current=page]/row:opacity-100" />
  return (
    <div className={cn("bg-surface-primary", mobile ? "mx-auto max-w-360 py-8" : "rounded-md border border-border/60 p-12 shadow-lg")}>
      <div className={cn("grid", mobile ? "gap-16" : "grid-cols-3 gap-16")}>
        {columns?.map(column => (
          <div key={column.title} className={mobile ? undefined : "p-12"}>
            <p className="px-12 pb-8 text-label uppercase tracking-wider text-brand-primary">{column.title}</p>
            {column.links.map(link => (
              <Link key={link.href} className={linkClass} onClick={navigate} href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}>
                <span>
                  <span className="block">{link.label}</span>
                  {link.hint && <span className="block text-body-sm text-text-secondary">{link.hint}</span>}
                </span>
                {arrow}
              </Link>
            ))}
          </div>
        ))}
        {feature && (
          <Link href={feature.href} onClick={navigate} className="group/feature flex flex-col overflow-hidden rounded-sm bg-surface-secondary text-brand-primary focus-visible:outline-brand-primary">
            {!mobile && (
              <div className="relative min-h-120 flex-1 overflow-hidden">
                <Image src={feature.image} alt="" fill sizes="33vw"
                  className="object-cover mix-blend-multiply motion-safe:transition-transform motion-safe:duration-300 group-hover/feature:scale-105" />
              </div>
            )}
            <span className="flex items-center justify-between gap-12 p-16 text-body-sm">
              {feature.label}
              <ArrowUpRight aria-hidden="true" className="h-20 w-20 shrink-0" />
            </span>
          </Link>
        )}
      </div>
      <Link href={href} onClick={navigate} aria-current={pathname === href ? "page" : undefined}
        className="mt-12 flex items-center gap-8 border-t border-border/60 px-12 pb-4 pt-12 text-body-sm text-brand-primary hover:text-text-primary focus-visible:outline-brand-primary">
        {label} overview <ArrowRight aria-hidden="true" className="h-16 w-16" />
      </Link>
    </div>
  )
}

export function NavigationLinks({ mobile = false, links = menu, onNavigate }: {
  mobile?: boolean
  links?: MenuItem[]
  onNavigate?: () => void
}) {
  const [active, setActive] = useState<string>()
  const root = useRef<HTMLDivElement>(null)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const hovered = useRef<string | undefined>(undefined)
  const pathname = usePathname()
  const id = useId()

  const cancel = useCallback(() => clearTimeout(timer.current), [])

  const close = useCallback(() => {
    cancel()
    hovered.current = undefined
    setActive(undefined)
  }, [cancel])

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) close()
    }
    document.addEventListener("pointerdown", dismiss)
    return () => {
      cancel()
      document.removeEventListener("pointerdown", dismiss)
    }
  }, [cancel, close])

  function navigate() {
    close()
    onNavigate?.()
  }

  return (
    <div ref={root} className={cn("relative flex items-center", mobile ? "w-full flex-col gap-8" : "gap-0")}
      onPointerLeave={event => {
        if (mobile || event.pointerType !== "mouse" || root.current?.querySelector(":focus-visible")) return
        cancel()
        timer.current = setTimeout(close, 220)
      }}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) close()
      }}
      onKeyDown={event => {
        if (event.key !== "Escape" || !active) return
        event.stopPropagation()
        root.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus()
        close()
      }}>
      {links.map(item => {
        const { href, label, columns } = item
        const expanded = active === href
        const current = pathname === href || pathname.startsWith(href + "/")
        const panel = id + label
        const trigger = cn(
          "inline-flex cursor-pointer items-center justify-center gap-4 rounded-full px-12 py-8 transition-colors hover:text-brand-primary focus-visible:outline-brand-primary",
          mobile ? "text-h3" : "text-body-sm",
          expanded || (!active && current) ? "bg-brand-primary/10 text-brand-primary" : "text-text-primary"
        )
        return (
          <div key={href} className={cn("flex flex-col items-center", mobile ? "w-full" : undefined)}
            onPointerEnter={event => {
              if (mobile || event.pointerType !== "mouse") return
              cancel()
              if (expanded) return
              timer.current = setTimeout(() => {
                hovered.current = columns ? href : undefined
                setActive(hovered.current)
              }, 150)
            }}
            onPointerLeave={() => { if (!expanded) cancel() }}>
            {columns ? (
              <>
                <button type="button" aria-expanded={expanded} aria-controls={panel} className={trigger}
                  onClick={event => {
                    cancel()
                    const pin = event.detail > 0 && hovered.current === href
                    hovered.current = undefined
                    setActive(expanded && !pin ? undefined : href)
                  }}>
                  {label}
                  <ChevronDown aria-hidden="true" className={cn("h-16 w-16 motion-safe:transition-transform", expanded ? "rotate-180" : undefined)} />
                </button>
                <div id={panel} hidden={!expanded} onPointerEnter={cancel}
                  className={mobile ? "w-full" : "absolute left-1/2 top-full w-880 -translate-x-1/2 pt-12"}>
                  {expanded && <MenuPanel item={item} mobile={mobile} navigate={navigate} />}
                </div>
              </>
            ) : (
              <Link href={href} className={trigger} aria-current={current ? "page" : undefined} onClick={navigate}>{label}</Link>
            )}
          </div>
        )
      })}
    </div>
  )
}
