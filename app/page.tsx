import { Navigation } from "@/components/blocks/navigation"
import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { HomeOverview } from "@/components/sections/home/home-overview"
import { FaqAccordion } from "@/components/ui/faq-accordion"
import { homeContent } from "@/lib/editorial"

export const metadata = {
  title: "Framework Island | " + homeContent.title + " " + homeContent.accent,
  description: homeContent.description,
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: homeContent.faq.map(({ question, answer }) => ({
    "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
  })),
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-1600 bg-surface-primary text-text-primary lg:px-40">
      <Navigation />
      <HomeOverview />
      <FaqAccordion split items={homeContent.faq} eyebrow="" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
      <Footer />
      <FooterBottom />
    </main>
  )
}
