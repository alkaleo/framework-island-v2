import type {
  RelatedArticleCardModel,
  ResourceDetailModel,
} from "./resource-detail-types"

import { resourcesBlogItems, resourcesTemplateItems } from "./resources-page-data"

const theFrameworkIslandExperiment: ResourceDetailModel = {
  kind: "blog",
  slug: "the-framework-island-experiment",
  heroTitle: "The Framework Island Experiment",
  heroImageSrc: "/images/blog/the-framework-island-experiment.webp",
  heroImageAlt:
    "We are building a factory that produces $10M-$100M SaaS startups fast.",
  breadcrumbSegmentLabel: "blog",
  breadcrumbSegmentHref: "/resources#blog",
  publishedLine: "October 6, 2026",
  author: "Adi Jagannathan",
  showApplyCta: true,
}

const starterLayout = (n: number): ResourceDetailModel => {
  const icons = [
    "/images/illustrations/01.webp",
    "/images/illustrations/02.webp",
    "/images/illustrations/03.webp",
    "/images/illustrations/01.webp",
  ] as const
  const heroImageSrc = icons[(n - 1) % icons.length]

  return {
    kind: "template",
    slug: `starter-layout-${n}`,
    heroTitle: `Starter layout ${n}.`,
    heroImageSrc,
    heroImageAlt: `Template preview for starter layout ${n}`,
    breadcrumbSegmentLabel: "templates",
    breadcrumbSegmentHref: "/resources#guides",
    publishedLine: "May 20, 2026",
    author: "Framework Island",
  }
}

const blogBySlug: Record<string, ResourceDetailModel> = {
  "the-framework-island-experiment": theFrameworkIslandExperiment,
}

const templateBySlug: Record<string, ResourceDetailModel> = {}
for (let n = 1; n <= 6; n += 1) {
  const slug = `starter-layout-${n}`
  templateBySlug[slug] = starterLayout(n)
}

export function getBlogDetail(slug: string): ResourceDetailModel | undefined {
  return blogBySlug[slug]
}

export function getTemplateDetail(
  slug: string
): ResourceDetailModel | undefined {
  return templateBySlug[slug]
}

export function getAllBlogSlugs(): string[] {
  return resourcesBlogItems.map((item) => item.slug)
}

export function getAllTemplateSlugs(): string[] {
  return resourcesTemplateItems
    .filter((item) => !item.href.startsWith("http"))
    .map((item) => item.slug)
}

export function getRelatedArticlesForSlug(
  currentSlug: string
): RelatedArticleCardModel[] {
  const pool = resourcesBlogItems.filter((item) => item.slug !== currentSlug)
  const first = pool[0]
  const second = pool[1] ?? pool[0]
  if (!first || !second) {
    return []
  }
  return [
    {
      href: `/resources/blog/${first.slug}`,
      imageSrc: first.imageSrc,
      imageAlt: first.imageAlt,
      date: first.date,
      author: first.author,
      title: first.title,
      description: first.description,
    },
    {
      href: `/resources/blog/${second.slug}`,
      imageSrc: second.imageSrc,
      imageAlt: second.imageAlt,
      date: second.date,
      author: second.author,
      title: second.title,
      description: second.description,
    },
  ]
}
