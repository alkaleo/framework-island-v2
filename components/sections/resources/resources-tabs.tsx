import Image from "next/image"
import Link from "next/link"

import { ContentCard } from "@/components/cards/content-card"
import { cn } from "@/lib/utils"

import type { FilterFmPost } from "@/lib/substack"

import {
  resourcesBlogItems,
  resourcesCaseStudyItems,
  resourcesGuideItems,
} from "./resources-page-data"

type ResourcesTabsProps = {
  className?: string
  only?: "guides" | "blog" | "case-studies" | "newsletters"
  newsletters: FilterFmPost[]
}

const cardLinkClass =
  "block min-w-0 rounded-sm no-underline transition-opacity hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand-primary"

const gridClass =
  "grid w-full grid-cols-1 gap-16 sm:grid-cols-2 md:grid-cols-3 md:gap-32"

function GuideCover({
  imageSrc,
  imageAlt,
}: {
  imageSrc: string
  imageAlt: string
}) {
  return (
    <article className="group/card flex w-full min-w-0 flex-col overflow-hidden rounded-xs border border-transparent bg-surface-secondary p-4 transition-[transform,box-shadow,background-color,border-color] duration-300 ease-out hover:-translate-y-2 hover:border-border hover:bg-surface-primary hover:shadow-md md:rounded-sm motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-none">
      <div className="relative aspect-[612/792] w-full overflow-hidden rounded-xs">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover grayscale"
          sizes="(min-width: 768px) 33vw, (min-width: 640px) 50vw, 100vw"
        />
      </div>
    </article>
  )
}

export function ResourcesTabs({ className, newsletters, only }: ResourcesTabsProps) {
  return (
    <section className={cn("w-full px-20 py-48 md:px-60 md:py-72 lg:py-96", className)}>
      <div className="flex w-full flex-col gap-48 md:gap-80">
        {(!only || only === "guides") && (
          <div id="guides" className="flex w-full scroll-mt-32 flex-col gap-24 md:gap-40">
            <h2 className="text-h2 text-text-primary">Guides</h2>
            <div className={gridClass}>
              {resourcesGuideItems.map((item) => {
                const cover = (
                  <GuideCover imageSrc={item.imageSrc} imageAlt={item.imageAlt} />
                )

                if (!item.href) {
                  return <div key={item.slug}>{cover}</div>
                }

                return (
                  <a
                    key={item.slug}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardLinkClass}
                  >
                    {cover}
                  </a>
                )
              })}
            </div>
          </div>
        )}

        {(!only || only === "case-studies") && (
          <div
            id="case-studies"
            className="flex w-full scroll-mt-32 flex-col gap-24 md:gap-40"
          >
            <h2 className="text-h2 text-text-primary">Case studies</h2>
            {resourcesCaseStudyItems.length > 0 ? (
              <div className={gridClass}>
                {resourcesCaseStudyItems.map((item) => (
                  <a
                    key={item.slug}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardLinkClass}
                  >
                    <GuideCover imageSrc={item.imageSrc} imageAlt={item.imageAlt} />
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-body-lg text-text-secondary">
                Case studies will appear here soon.
              </p>
            )}
          </div>
        )}

        {(!only || only === "newsletters") && (
          <div
            id="newsletters"
            className="flex w-full scroll-mt-32 flex-col gap-24 md:gap-40"
          >
            <h2 className="text-h2 text-text-primary">FilterFM</h2>
            {newsletters.length > 0 ? (
              <div className={gridClass}>
                {newsletters.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cardLinkClass}
                  >
                    <ContentCard
                      variant="blog"
                      className="w-full [&_img]:grayscale"
                      imageSrc="/images/illustrations/08.webp"
                      imageAlt=""
                      date={item.date}
                      author={item.author}
                      title={item.title}
                      description={item.description}
                    />
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-body-lg text-text-secondary">
                Newsletter issues will appear here.{" "}
                <a
                  href="https://filterfm.substack.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-primary underline-offset-4 hover:underline"
                >
                  Read FilterFM on Substack
                </a>
                .
              </p>
            )}
          </div>
        )}

        {(!only || only === "blog") && (
          <div
            id="blog"
            className="flex w-full scroll-mt-32 flex-col gap-24 md:gap-40"
          >
            <h2 className="text-h2 text-text-primary">Articles</h2>
            <div className={gridClass}>
              {resourcesBlogItems.map((item) => (
                <Link key={item.slug} href={item.href} className={cardLinkClass}>
                  <ContentCard
                    variant="blog"
                    className="w-full [&_img]:grayscale"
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
          </div>
        )}
      </div>
    </section>
  )
}
