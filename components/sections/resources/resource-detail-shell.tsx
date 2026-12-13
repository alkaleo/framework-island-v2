import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { InnerPageHero } from "@/components/blocks/inner-page-hero"
import { Navigation } from "@/components/blocks/navigation"
import { ContactForm } from "@/components/sections/contact/contact-form"
import { ShareLinks } from "@/components/ui/share-links"

import { getRelatedArticlesForSlug } from "./resource-detail-data"
import { ResourceDetailContent } from "./resource-detail-content"
import { resourcesBlogItems } from "./resources-page-data"
import { RelatedResources } from "./related-resources"
import type { ResourceDetailModel } from "./resource-detail-types"

const BASE_URL = "https://frameworkisland.com"

type ResourceDetailShellProps = {
  detail: ResourceDetailModel
}

export function ResourceDetailShell({ detail }: ResourceDetailShellProps) {
  const breadcrumbTitle = detail.heroTitle.endsWith(".")
    ? detail.heroTitle.slice(0, -1)
    : detail.heroTitle

  const breadcrumb = [
    {
      label: detail.breadcrumbSegmentLabel,
      href: detail.breadcrumbSegmentHref,
    },
    { label: breadcrumbTitle },
  ]

  const related = getRelatedArticlesForSlug(detail.slug)

  const pagePath =
    detail.kind === "blog"
      ? `/resources/blog/${detail.slug}`
      : `/resources/templates/${detail.slug}`
  const pageUrl = `${BASE_URL}${pagePath}`

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: detail.breadcrumbSegmentLabel,
        item: `${BASE_URL}${detail.breadcrumbSegmentHref.split("#")[0]}`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: breadcrumbTitle,
        item: pageUrl,
      },
    ],
  }

  const blogItem =
    detail.kind === "blog"
      ? resourcesBlogItems.find((item) => item.slug === detail.slug)
      : undefined

  const parsedPublishedDate = new Date(detail.publishedLine)
  const datePublished = Number.isNaN(parsedPublishedDate.getTime())
    ? undefined
    : parsedPublishedDate.toISOString()

  const articleJsonLd = blogItem
    ? {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: breadcrumbTitle,
        description: blogItem.description,
        image: `${BASE_URL}${detail.heroImageSrc}`,
        datePublished,
        author: { "@type": "Person", name: detail.author },
        publisher: { "@id": `${BASE_URL}/#organization` },
        mainEntityOfPage: pageUrl,
        url: pageUrl,
      }
    : null

  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {articleJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
      ) : null}
      <div className="mx-auto max-w-1600 overflow-x-hidden px-0 lg:px-40">
        <Navigation />

        <InnerPageHero
          variant="article"
          title={detail.heroTitle}
          imageSrc={detail.heroImageSrc}
          imageAlt={detail.heroImageAlt}
          breadcrumb={breadcrumb}
          meta={
            <>
              {`${detail.publishedLine} by `}
              <span className="text-brand-primary">{detail.author}</span>
            </>
          }
        />

        <div className="flex w-full flex-col items-center px-20 py-48 md:px-60 md:py-120">
          <div className="flex w-full flex-col items-center gap-48 md:gap-60">
            <ResourceDetailContent slug={detail.slug} />

            {detail.showApplyCta ? (
              <div className="flex w-full max-w-720 flex-col gap-24 border-t border-border pt-48 md:gap-32 md:pt-60">
                <div className="flex flex-col gap-8">
                  <h2 className="text-h3 text-text-primary">
                    Apply to Work With Us
                  </h2>
                  <p className="text-body-md font-light text-text-secondary">
                    If you&apos;ve spent years becoming an expert in your
                    industry and want to turn that knowledge into a software
                    company, we&apos;d like to hear from you.
                  </p>
                </div>
                <ContactForm ctaLocation="blog_apply_cta_form" />
              </div>
            ) : null}

            <ShareLinks />

            {related.length > 0 ? (
              <>
                <div className="w-full max-w-720 border-t border-border" aria-hidden="true" />
                <RelatedResources items={related} />
              </>
            ) : null}
          </div>
        </div>

        <Footer />

        <FooterBottom />
      </div>
    </main>
  )
}
