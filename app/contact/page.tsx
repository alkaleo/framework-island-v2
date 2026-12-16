import { PageLead, SiteFrame } from "@/components/blocks/site-frame"
import { drafts } from "@/lib/drafts"
import type { Metadata } from "next"
import { ContactSection } from "@/components/sections/contact/contact-section"

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Framework Island for partnership inquiries, venture proposals, or to learn how our platform can accelerate your company.",
}

export default function ContactPage() {
  return (
    <SiteFrame>
      <PageLead href="/contact" label="Contact us" heading={drafts["/contact"].title}
        description={drafts["/contact"].description} />
      <ContactSection />
    </SiteFrame>
  )
}
