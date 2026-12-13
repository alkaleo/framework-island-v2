export type ResourceDetailKind = "blog" | "template"

export type ResourceDetailModel = {
  kind: ResourceDetailKind
  slug: string
  heroTitle: string
  heroImageSrc: string
  heroImageAlt: string
  breadcrumbSegmentLabel: string
  breadcrumbSegmentHref: string
  publishedLine: string
  author: string
  showApplyCta?: boolean
}

export type RelatedArticleCardModel = {
  href: string
  imageSrc: string
  imageAlt: string
  date: string
  author: string
  title: string
  description: string
}
