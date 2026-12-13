import Link from "next/link"

import { ContentCard } from "@/components/cards/content-card"
import { cn } from "@/lib/utils"

import type { RelatedArticleCardModel } from "./resource-detail-types"

type RelatedResourcesProps = {
  items: RelatedArticleCardModel[]
  className?: string
}

const cardLinkClass =
  "block min-w-0 rounded-sm no-underline transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand-primary"

export function RelatedResources({ items, className }: RelatedResourcesProps) {
  if (items.length === 0) {
    return null
  }

  return (
    <section className={cn("w-full max-w-720", className)}>
      <h2 className="text-h3 text-text-primary">Related articles</h2>

      <div className="mt-32 grid w-full grid-cols-1 gap-16 md:grid-cols-2 md:gap-20">
        {items.map((item) => (
          <Link key={item.href} href={item.href} className={cardLinkClass}>
            <ContentCard
              variant="blog"
              className="w-full"
              imageSrc={item.imageSrc}
              imageAlt={item.imageAlt}
              date={item.date}
              author={item.author}
              title={item.title}
              description={item.description}
            />
          </Link>
        ))}
      </div>
    </section>
  )
}
