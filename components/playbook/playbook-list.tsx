import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

export type PlaybookListVariant = "unordered" | "ordered"

export type PlaybookListProps = {
  variant: PlaybookListVariant
  items: string[]
  className?: string
  itemClassName?: string
}

const listItemLayout =
  "flex items-start gap-8 text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary"

const markerBase =
  "mt-[5px] flex size-[14px] shrink-0 items-center justify-center overflow-hidden rounded-md bg-brand-primary"

function UnorderedMarker() {
  return (
    <span className={markerBase} aria-hidden={true}>
      <Check
        className="size-[8px] text-surface-primary"
        strokeWidth={2.5}
        aria-hidden={true}
      />
    </span>
  )
}

function OrderedMarker({ index }: { index: number }) {
  return (
    <span className={markerBase} aria-hidden={true}>
      <span className="text-label leading-12 tracking-[-0.12px] text-surface-primary">
        {index}
      </span>
    </span>
  )
}

export function PlaybookList({
  variant,
  items,
  className,
  itemClassName,
}: PlaybookListProps) {
  const ListTag = variant === "ordered" ? "ol" : "ul"

  return (
    <ListTag className={cn("m-0 flex list-none flex-col gap-20 p-0", className)}>
      {items.map((item, index) => (
        <li key={`${variant}-${index}-${item}`} className={cn(listItemLayout, itemClassName)}>
          {variant === "ordered" ? (
            <OrderedMarker index={index + 1} />
          ) : (
            <UnorderedMarker />
          )}
          <span className="min-w-0 flex-1">{item}</span>
        </li>
      ))}
    </ListTag>
  )
}
