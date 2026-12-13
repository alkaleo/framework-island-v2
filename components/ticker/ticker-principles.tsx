import {
  Children,
  cloneElement,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from "react"

import { cn } from "@/lib/utils"

type TickerProps = {
  children: ReactNode
  className?: string
  trackClassName?: string
  duration?: string
  mobileDuration?: string
}

function withPrefixedKeys(children: ReactNode, prefix: string) {
  return Children.map(children, (child, index) => {
    if (!isValidElement(child)) return child

    const element = child as ReactElement<{ key?: string | number }>
    const key =
      element.key != null
        ? `${prefix}-${String(element.key)}`
        : `${prefix}-${index}`

    return cloneElement(element, { key })
  })
}

export function Ticker({
  children,
  className,
  trackClassName,
  duration = "140s",
  mobileDuration,
}: TickerProps) {
  return (
    <div
      className={cn("ticker-root overflow-hidden py-8", className)}
      style={{
        ["--ticker-duration" as string]: duration,
        ["--ticker-duration-mobile" as string]: mobileDuration ?? duration,
      }}
    >
      <div
        className={cn(
          "ticker-track flex w-max items-stretch gap-20 [&>*]:shrink-0",
          trackClassName
        )}
      >
        {withPrefixedKeys(children, "a")}
        {withPrefixedKeys(children, "b")}
      </div>
    </div>
  )
}