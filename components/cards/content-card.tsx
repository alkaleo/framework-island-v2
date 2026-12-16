import { ArrowUpRight } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

import { cn } from "@/lib/utils"

const cardInteraction =
  "group/card transition-[transform,box-shadow,background-color,border-color] duration-300 ease-out hover:-translate-y-2 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-none"

const cardChrome =
  "flex w-full min-w-0 flex-col rounded-xs border border-transparent bg-surface-secondary md:rounded-sm hover:border-border hover:bg-surface-primary"

const principleCardChrome =
  "flex w-320 min-w-320 max-w-320 shrink-0 flex-col overflow-hidden rounded-xs border border-transparent bg-surface-secondary md:rounded-sm hover:border-border hover:bg-surface-primary"

type ContentCardPrincipleProps = {
  variant: "principle"
  number: number
  title: string
  description: string
  illustrationSrc?: string
  illustrationAlt?: string
  className?: string
}

type ContentCardBlogProps = {
  variant: "blog"
  imageSrc: string
  imageAlt: string
  date: string
  author: string
  title: string
  description: string
  className?: string
}

type ContentCardTemplateBase = {
  variant: "template"
  imageAlt: string
  category: string
  title: string
  description: string
  className?: string
}

type ContentCardTemplateWithIcon = ContentCardTemplateBase & {
  iconSrc: string
  imageSrc?: undefined
}

type ContentCardTemplateWithImage = ContentCardTemplateBase & {
  imageSrc: string
  iconSrc?: undefined
}

type IllustratedCardProps = {
  variant: "illustrated"
  layout: "path" | "guide"
  imageSrc: string
  title: string
  description: string
  href: string
  className?: string
}

export type ContentCardProps =
  | IllustratedCardProps
  | ContentCardPrincipleProps
  | ContentCardBlogProps
  | ContentCardTemplateWithIcon
  | ContentCardTemplateWithImage

export function ContentCard(props: ContentCardProps) {
  if (props.variant === "illustrated") {
    const path = props.layout === "path"
    return (
      <Link href={props.href} className={cn(
        "group relative flex min-w-0 gap-20 focus-visible:outline-brand-primary",
        path ? "flex-col border-t border-border pt-20 sm:flex-col-reverse sm:justify-end lg:flex-row lg:items-center lg:justify-between lg:pt-40" : "items-center border-t border-border pt-16 md:flex-col md:items-stretch md:border-0 md:pt-0",
        props.className
      )}>
        <div className={cn("flex flex-col gap-12", !path && "flex-1 md:order-last")}>
          <div className={cn("flex items-center justify-between gap-12", path && "min-h-56 pr-80 sm:min-h-0 sm:pr-0")}>
            <h3 className={cn(path ? "text-h3" : "text-h4", "transition-colors group-hover:text-brand-primary")}>{props.title}</h3>
            {!path && <ArrowUpRight aria-hidden className="size-20 shrink-0 text-brand-primary" />}
          </div>
          <p className={cn("text-body-md text-pretty text-text-secondary", !path && "hidden md:block")}>{props.description}</p>
          {path && (
            <span className="mt-8 inline-flex items-center gap-8 text-body-md text-brand-primary">
              Explore {props.title} <ArrowUpRight aria-hidden className="size-20 motion-safe:transition-transform group-hover:translate-x-2 group-hover:-translate-y-2" />
            </span>
          )}
        </div>
        <div className={cn("relative shrink-0 overflow-hidden", path
          ? "absolute! right-0 top-16 size-64 sm:relative! sm:top-auto sm:h-140 sm:w-full lg:size-160 xl:size-200"
          : "size-64 rounded-xs md:h-180 md:w-full md:rounded-sm md:bg-text-primary/3 lg:h-220")}>
          <Image src={props.imageSrc} alt="" fill sizes={path ? "200px" : "240px"}
            className={cn("object-contain mix-blend-multiply motion-safe:transition-transform motion-safe:duration-500 group-hover:scale-105", !path && "md:p-20 lg:p-28")} />
        </div>
      </Link>
    )
  }

  if (props.variant === "principle") {
    const {
      number,
      title,
      description,
      illustrationSrc,
      illustrationAlt,
      className,
    } = props

    const hasIllustration = Boolean(illustrationSrc)

    return (
      <article
        className={cn(
          principleCardChrome,
          cardInteraction,
          "justify-between gap-8 p-16 md:h-320 md:cursor-pointer md:p-20",
          className
        )}
      >
        <div className="relative flex h-52 w-full min-w-0 items-start">
          <p
            className={cn(
              "relative z-10 text-h2 text-border transition-opacity duration-300 ease-out",
              hasIllustration ? "group-hover/card:opacity-0" : undefined
            )}
          >
            {number}
          </p>

          {hasIllustration && illustrationSrc ? (
            <div
              className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 ease-out group-hover/card:opacity-100"
              aria-hidden="true"
            >
              <div className="relative h-full w-full">
                <Image
                  src={illustrationSrc}
                  alt={illustrationAlt ?? ""}
                  fill
                  className="object-contain object-left"
                  sizes="320px"
                />
              </div>
            </div>
          ) : null}
        </div>

        <div className="flex min-w-0 flex-col gap-8">
          <h3 className="min-w-0 text-body-lg text-text-primary">{title}</h3>
          <p className="min-w-0 break-words text-body-sm text-text-secondary">
            {description}
          </p>
        </div>
      </article>
    )
  }

  if (props.variant === "blog") {
    const { imageSrc, imageAlt, date, author, title, description, className } =
      props

    return (
      <article className={cn(cardChrome, cardInteraction, "p-4", className)}>
        <div className="relative h-160 w-full overflow-hidden rounded-xs md:h-200">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          />
        </div>

        <div className="flex flex-col gap-8 p-12 md:p-16">
          <p className="text-label text-text-secondary">
            <time>{date}</time>
            <span aria-hidden="true"> · </span>
            <span>{author}</span>
          </p>

          <h3 className="text-body-lg text-text-primary">{title}</h3>

          <p className="line-clamp-2 text-body-sm text-text-secondary">
            {description}
          </p>
        </div>
      </article>
    )
  }

  const {
    iconSrc,
    imageSrc,
    imageAlt,
    category,
    title,
    description,
    className,
  } = props

  if (imageSrc) {
    return (
      <article
        className={cn(
          cardChrome,
          cardInteraction,
          "overflow-hidden p-0",
          className
        )}
      >
        <Image
          src={imageSrc}
          alt={imageAlt || title}
          width={612}
          height={792}
          className="h-auto w-full"
          sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
        <span className="sr-only">
          {category}. {title}. {description}
        </span>
      </article>
    )
  }

  return (
    <article
      className={cn(
        cardChrome,
        cardInteraction,
        "gap-24 p-16 md:h-360 md:justify-between md:gap-0 md:p-20",
        className
      )}
    >
      <div className="relative h-80 w-80 shrink-0">
        <Image
          src={iconSrc!}
          alt={imageAlt}
          width={80}
          height={80}
          className="object-contain"
        />
      </div>

      <div className="flex flex-col gap-8">
        <p className="text-label text-brand-primary">{category}</p>
        <h3 className="text-body-lg text-text-primary">{title}</h3>
        <p className="text-body-sm text-text-secondary">{description}</p>
      </div>
    </article>
  )
}
