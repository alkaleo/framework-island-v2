import { drafts } from "@/lib/drafts"
import type { Metadata } from "next"
import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { InnerPageHero } from "@/components/blocks/inner-page-hero"
import { Navigation } from "@/components/blocks/navigation"
import { ContactSection } from "@/components/sections/contact/contact-section"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Framework Island for partnership inquiries, venture proposals, or to learn how our platform can accelerate your company.",
}

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <div className="mx-auto max-w-1600 overflow-x-hidden px-0 lg:px-40">
        <Navigation />

        <InnerPageHero
          variant="inner"
          title={drafts["/contact"].title}
          description={drafts["/contact"].description}
          imageSrc="/images/hero/hero-contact.webp"
          imageAlt="Network illustration for contact and partnerships"
        />

        <ContactSection />

        <Footer />

        <FooterBottom />
      </div>
    </main>
  )
}
