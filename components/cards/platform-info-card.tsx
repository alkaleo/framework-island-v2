import type { ReactNode } from "react"
import Image from "next/image"

import { PlaybookList } from "@/components/playbook/playbook-list"
import { cn } from "@/lib/utils"

type PlatformInfoCardBaseProps = {
  title: string
  imageSrc?: string
  imageAlt?: string
  imageClassName?: string
  illustration?: ReactNode
  className?: string
}

type PlatformInfoCardDescriptionProps = PlatformInfoCardBaseProps & {
  variant?: "description"
  description: string
  items?: never
}

type PlatformInfoCardListProps = PlatformInfoCardBaseProps & {
  variant: "list"
  items: string[]
  description?: never
}

export type PlatformInfoCardProps =
  | PlatformInfoCardDescriptionProps
  | PlatformInfoCardListProps

export function PlatformInfoCard(props: PlatformInfoCardProps) {
  const {
    title,
    imageSrc,
    imageAlt = "",
    imageClassName,
    illustration,
    className,
  } = props

  return (
    <article className={cn("flex flex-col items-start gap-24", className)}>
      <div className="relative h-64 w-64 shrink-0 md:h-80 md:w-80">
        {illustration ? (
          <div
            className={cn(
              "flex h-full w-full items-center justify-center rounded-full bg-surface-secondary",
              imageClassName
            )}
          >
            {illustration}
          </div>
        ) : imageSrc ? (
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className={cn("object-contain", imageClassName)}
            sizes="(min-width: 768px) 80px, 64px"
          />
        ) : null}
      </div>

      <div className="flex w-full min-w-0 flex-col items-start gap-8 md:gap-12">
        <h3 className="w-full text-h3 text-brand-primary">{title}</h3>
        {props.variant === "list" ? (
          <PlaybookList
            variant="unordered"
            items={props.items}
            className="w-full gap-6 md:gap-8"
          />
        ) : (
          <p className="w-full text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary">
            {props.description}
          </p>
        )}
      </div>
    </article>
  )
}
