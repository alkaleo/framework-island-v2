import Image from "next/image"
import Link from "next/link"

import {
  resourcesBlogItems,
  resourcesGuideItems,
} from "@/components/sections/resources/resources-page-data"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

import { ResourcesTicker } from "./resources-ticker"

import type { FilterFmPost } from "@/lib/substack"

type ResourcesCarouselProps = {
  className?: string
  newsletters: FilterFmPost[]
}

const cardChrome =
  "flex h-full w-full flex-col overflow-hidden rounded-xs border border-transparent bg-surface-secondary transition-[transform,box-shadow,background-color,border-color] duration-300 ease-out hover:-translate-y-2 hover:border-border hover:bg-surface-primary hover:shadow-md md:rounded-sm"

const cardLinkClass =
  "block h-380 w-280 shrink-0 rounded-sm no-underline transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand-primary md:h-420 md:w-320"

function GuideCover({
  imageSrc,
  imageAlt,
}: {
  imageSrc: string
  imageAlt: string
}) {
  return (
    <article className={cn(cardChrome, "p-4")}>
      <div className="relative w-full flex-1 overflow-hidden rounded-xs">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="320px"
        />
      </div>
    </article>
  )
}

function NewsletterCard({
  imageSrc,
  imageAlt,
  date,
  author,
  title,
  description,
}: {
  imageSrc: string
  imageAlt: string
  date: string
  author: string
  title: string
  description: string
}) {
  return (
    <article className={cn(cardChrome, "p-4")}>
      <div className="relative h-160 w-full shrink-0 overflow-hidden rounded-xs md:h-200">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover"
          sizes="320px"
        />
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-8 overflow-hidden p-12 md:p-16">
        <p className="text-label text-text-secondary">
          <time>{date}</time>
          <span aria-hidden="true"> · </span>
          <span>{author}</span>
        </p>

        <h3 className="line-clamp-2 text-body-lg text-text-primary">{title}</h3>

        <p className="line-clamp-2 text-body-sm text-text-secondary">
          {description}
        </p>
      </div>
    </article>
  )
}

export function ResourcesCarousel({
  className,
  newsletters,
}: ResourcesCarouselProps) {
  const guideItems = resourcesGuideItems.map((item) => ({
    key: `guide-${item.slug}`,
    href: item.href,
    internal: false,
    node: <GuideCover imageSrc={item.imageSrc} imageAlt={item.imageAlt} />,
  }))

  const newsletterItems = newsletters.map((item) => ({
    key: `newsletter-${item.slug}`,
    href: item.href,
    internal: false,
    node: (
      <NewsletterCard
        imageSrc={item.imageSrc}
        imageAlt={item.imageAlt}
        date={item.date}
        author={item.author}
        title={item.title}
        description={item.description}
      />
    ),
  }))

  const blogItems = resourcesBlogItems.map((item) => ({
    key: `blog-${item.slug}`,
    href: item.href,
    internal: true,
    node: (
      <NewsletterCard
        imageSrc={item.imageSrc}
        imageAlt={item.imageAlt}
        date={item.date}
        author={item.author}
        title={item.title}
        description={item.description}
      />
    ),
  }))

  const items = [...guideItems, ...blogItems, ...newsletterItems]

  if (items.length === 0) {
    return null
  }

  return (
    <section className={cn("w-full pb-48 pt-24 md:pb-120 md:pt-60", className)}>
      <div className="flex flex-col items-start gap-24 px-20 text-left md:gap-32 md:px-60">
        <div className="flex flex-col items-start gap-8">
          <p className="text-body-md text-brand-primary">Resources</p>
          <h2 className="text-h2 text-text-primary">
            What’s New at Framework Island
          </h2>
        </div>

        <Button
          size="large"
          variant="stroke"
          href="/resources"
          ctaName="learn_more"
          ctaLocation="homepage_resources_carousel"
        >
          Explore Resources
        </Button>
      </div>

      <div className="mt-40 md:mt-60">
        <ResourcesTicker>
          {items.map((item) => {
            if (!item.href) {
              return (
                <div key={item.key} className={cardLinkClass}>
                  {item.node}
                </div>
              )
            }

            if (item.internal) {
              return (
                <Link key={item.key} href={item.href} className={cardLinkClass}>
                  {item.node}
                </Link>
              )
            }

            return (
              <a
                key={item.key}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cardLinkClass}
              >
                {item.node}
              </a>
            )
          })}
        </ResourcesTicker>
      </div>
    </section>
  )
}
