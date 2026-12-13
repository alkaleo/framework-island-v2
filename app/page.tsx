import type { Metadata } from "next"
import { AnnouncementBar } from "@/components/blocks/announcement-bar"
import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { Navigation } from "@/components/blocks/navigation"
import { Comparison } from "@/components/sections/home/comparison"
import { Faq, homeFaqItems } from "@/components/sections/home/faq"
import { Hero } from "@/components/sections/home/hero"
import { Model } from "@/components/sections/home/model"
import { Platform } from "@/components/sections/home/platform"
import { Portfolio } from "@/components/sections/home/portfolio"
import { ResourcesCarousel } from "@/components/sections/home/resources-carousel"
import { getFilterFmPosts } from "@/lib/substack"

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeFaqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
}

export const metadata: Metadata = {
  title: "Framework Island — Building Companies on Shared Infrastructure",
  description:
    "Framework Island is a venture studio that creates and scales AI-powered companies on a shared foundation of technology, frameworks, and culture.",
}

export default async function HomePage() {
  const newsletters = await getFilterFmPosts()

  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <AnnouncementBar />

      <div className="mx-auto max-w-1600 px-0 lg:px-40">
        <Navigation />

        <Hero />

        <Model />

        <Comparison />

        <Platform />

        <Portfolio />

        <ResourcesCarousel newsletters={newsletters} />

        <Faq />

        <Footer />

        <FooterBottom />
      </div>
    </main>
  )
}