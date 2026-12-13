import { Directory } from "@/components/sections/directory"
import { resources } from "@/lib/site-map"
import type { Metadata } from "next"

import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { InnerPageHero } from "@/components/blocks/inner-page-hero"
import { Navigation } from "@/components/blocks/navigation"
import { ResourcesTabs } from "@/components/sections/resources/resources-tabs"
import { getFilterFmPosts } from "@/lib/substack"

export const metadata: Metadata = {
  title: "Resources — Framework Island",
  description:
    "Explore guides, newsletters, and articles built to help you navigate AI, grow your business, and understand what’s next.",
}

export default async function ResourcesPage() {
  const newsletters = await getFilterFmPosts()

  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <div className="mx-auto max-w-1600 overflow-x-hidden px-0 lg:px-40">
        <Navigation />

        <InnerPageHero
          variant="inner"
          title="resources."
          description="Explore guides, newsletters, and articles built to help you navigate AI, grow your business, and understand what’s next."
          imageSrc="/images/hero/hero-resources.webp"
          imageAlt="Technical compass illustration for resources"
        />

        <Directory title="Browse by format" items={resources} />

        <ResourcesTabs newsletters={newsletters} />

        <Footer />

        <FooterBottom />
      </div>
    </main>
  )
}
