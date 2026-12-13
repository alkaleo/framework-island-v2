export type ResourcesTemplateItem = {
  slug: string
  href: string
  iconSrc: string
  imageAlt: string
  category: string
  title: string
  description: string
}

export type ResourcesBlogItem = {
  slug: string
  href: string
  imageSrc: string
  imageAlt: string
  date: string
  author: string
  title: string
  description: string
}

export type ResourcesGuideItem = {
  slug: string
  href?: string
  imageSrc: string
  imageAlt: string
}

export type ResourcesCaseStudyItem = {
  slug: string
  href: string
  imageSrc: string
  imageAlt: string
  client: string
  title: string
  description: string
}

export const resourcesGuideItems: ResourcesGuideItem[] = [
  {
    slug: "ai-readiness-self-audit",
    href: "https://43199990.fs1.hubspotusercontent-na1.net/hubfs/43199990/9.16.26%20Groundwork%20AI%20Readiness%20Self-Audit%20v3.pdf",
    imageSrc: "/images/guides/ai-readiness-self-audit.png",
    imageAlt:
      "Groundwork self-audit: Is your business ready for AI? A practical self-audit for business owners and leaders.",
  },
]

export const resourcesCaseStudyItems: ResourcesCaseStudyItem[] = [
  {
    slug: "restorative-dentistry-group",
    href: "https://43199990.fs1.hubspotusercontent-na1.net/hubfs/43199990/Case%20Studies/Restorative%20Dental%20-%20Case%20Study.pdf",
    imageSrc: "/images/case-studies/restorative-dentistry.png",
    imageAlt:
      "Groundwork case study cover: Connecting Dental Operations and Sales with an Intelligent Integration, for Restorative Dentistry Group.",
    client: "Restorative Dentistry Group",
    title: "Connecting Dental Operations and Sales with an Intelligent Integration",
    description:
      "How Groundwork connected Dentrix Ascend and HubSpot so Restorative Dentistry Group's operations and sales teams work from one source of truth.",
  },
  {
    slug: "stoic-cigars",
    href: "https://43199990.fs1.hubspotusercontent-na1.net/hubfs/43199990/Case%20Studies/Stoic%20Cigars%20-%20Case%20Study.pdf",
    imageSrc: "/images/case-studies/stoic-cigars.jpg",
    imageAlt:
      "Groundwork case study cover: Building a Connected Digital Community for Stoic Cigars.",
    client: "Stoic Cigars",
    title: "Building a Connected Digital Community for Stoic Cigars",
    description:
      "How Groundwork helped Stoic Cigars build a connected digital community around its brand.",
  },
  {
    slug: "wemes",
    href: "https://43199990.fs1.hubspotusercontent-na1.net/hubfs/43199990/Case%20Studies/Wemes%20-%20Case%20Study.pdf",
    imageSrc: "/images/case-studies/wemes.jpg",
    imageAlt:
      "Groundwork case study cover: Turning Shared Interests Into Real-World Connections, for Wemes.",
    client: "Wemes",
    title: "Turning Shared Interests Into Real-World Connections",
    description:
      "How Groundwork helped Wemes turn shared interests into real-world connections through community technology.",
  },
]

export const resourcesTemplateItems: ResourcesTemplateItem[] = [
  {
    slug: "starter-layout-1",
    href: "/resources/templates/starter-layout-1",
    iconSrc: "/images/illustrations/01.webp",
    imageAlt: "",
    category: "Guide",
    title: "Starter layout 1",
    description:
      "Placeholder description for a marketing or product template you can adapt for launches and campaigns.",
  },
]

export const resourcesBlogItems: ResourcesBlogItem[] = [
  {
    slug: "the-framework-island-experiment",
    href: "/resources/blog/the-framework-island-experiment",
    imageSrc: "/images/blog/the-framework-island-experiment.webp",
    imageAlt:
      "We are building a factory that produces $10M-$100M SaaS startups fast.",
    date: "October 6, 2026",
    author: "Adi Jagannathan",
    title: "The Framework Island Experiment",
    description:
      "How do you build a factory that repeatedly creates $10M-$100M companies? The long-term bet behind Framework Island.",
  },
]
