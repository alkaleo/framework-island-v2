import type { Metadata } from "next"

import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { InnerPageHero } from "@/components/blocks/inner-page-hero"
import { Navigation } from "@/components/blocks/navigation"
import { Approach } from "@/components/sections/groundwork/approach"
import { BuildingScale } from "@/components/sections/groundwork/building-scale"
import { Cta } from "@/components/sections/groundwork/cta"
import { Ecosystem } from "@/components/sections/groundwork/ecosystem"
import { Faq, groundworkFaqItems } from "@/components/sections/groundwork/faq"
import { HowWeWork } from "@/components/sections/groundwork/how-we-work"
import { Implementation } from "@/components/sections/groundwork/implementation"
import { Infrastructure } from "@/components/sections/groundwork/infrastructure"

export const metadata: Metadata = {
  title: "Groundwork | Framework Island",
  description:
    "We build AI-native systems that combine proven infrastructure with custom software to help companies work smarter and scale faster.",
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: groundworkFaqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
}

export default function GroundworkPage() {
  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-1600 overflow-x-hidden px-0 lg:px-40">
        <Navigation />

        <InnerPageHero
          variant="groundwork"
          title={"AI-Native Infrastructure\nfor Founder-Led Companies"}
          description="We build AI-native systems that combine proven infrastructure with custom software to help companies work smarter and scale faster."
          imageAlt="Groundwork hero illustration"
        />

        <Infrastructure />

        <Implementation />

        <HowWeWork />

        <Approach />

        <BuildingScale />

        <Ecosystem />

        <Faq />

        <Cta />

        <Footer />

        <FooterBottom />
      </div>
    </main>
  )
}
