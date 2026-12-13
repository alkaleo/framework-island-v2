import type { Metadata } from "next"
import NextLink from "next/link"

import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { InnerPageHero } from "@/components/blocks/inner-page-hero"
import { Navigation } from "@/components/blocks/navigation"

const SMS_NUMBER_DISPLAY = "+1 (424) 367-1620"
const SMS_NUMBER_HREF = "sms:+14243671620"

export const metadata: Metadata = {
  title: "Text Framework Island",
  description:
    "Text Framework Island at +1 (424) 367-1620 to start a conversation. Reply YES to opt in to SMS communications.",
}

const linkClasses =
  "text-body-md text-text-primary underline underline-offset-4 transition-colors hover:text-brand-primary"

const disclosures = [
  "Message frequency varies based on your interactions with us.",
  "Message and data rates may apply.",
  "Reply STOP to opt out at any time.",
  "Reply HELP for help.",
  "Consent to receive text messages is not a condition of purchasing any goods or services.",
]

export default function TextPage() {
  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <div className="mx-auto max-w-1600 overflow-x-hidden px-0 lg:px-40">
        <Navigation />

        <InnerPageHero
          variant="legal"
          title="text framework island"
          description="Have a question or need to reach our team?"
        />

        <section className="w-full px-20 py-48 md:px-60 md:py-60">
          <div className="flex w-full max-w-720 flex-col gap-24">
            <p className="text-body-md font-light text-text-secondary">
              Text{" "}
              <a
                href={SMS_NUMBER_HREF}
                className={linkClasses}
              >
                {SMS_NUMBER_DISPLAY}
              </a>{" "}
              to start a conversation with Framework Island.
            </p>

            <p className="text-body-md font-light text-text-secondary">
              After you send your first message, we&apos;ll ask you to confirm
              that you&apos;d like to receive SMS communications from Framework
              Island.
            </p>

            <p className="text-body-md font-light text-text-secondary">
              To opt in to ongoing text messages, reply YES.
            </p>

            <p className="text-body-md font-light text-text-secondary">
              By replying YES, you agree to receive text messages from Framework
              Island regarding client communications, questions, updates, and
              other business-related communications.
            </p>

            <ul className="flex list-disc flex-col gap-8 pl-24 text-body-md text-text-secondary">
              {disclosures.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <p className="text-body-md font-light text-text-secondary">
              See our{" "}
              <NextLink href="/privacy-policy" className={linkClasses}>
                Privacy Policy
              </NextLink>{" "}
              and{" "}
              <NextLink href="/terms-of-service" className={linkClasses}>
                Terms &amp; Conditions
              </NextLink>
              .
            </p>
          </div>
        </section>

        <Footer />

        <FooterBottom />
      </div>
    </main>
  )
}
