import type { Metadata } from "next"
import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { InnerPageHero } from "@/components/blocks/inner-page-hero"
import { Navigation } from "@/components/blocks/navigation"
import { Equity } from "@/components/sections/ventures/equity"
import { VentureList } from "@/components/sections/ventures/venture-list"
import { WorkWithUs } from "@/components/sections/ventures/work-with-us"

export const metadata: Metadata = {
  title: "Ventures",
  description:
    "Portfolio companies powered by the Framework Island platform — including Skywolf (legislative intelligence) and TradeJoy (trade association OS).",
}

export default function VenturesPage() {
  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <div className="mx-auto max-w-1600 px-0 lg:px-40">
        <Navigation />

        <InnerPageHero
          variant="inner"
          title="ventures."
          description="Companies powered by the Framework Island platform."
          hideDescriptionOnMobile
          imageSrc="/images/hero/hero-ventures.webp"
          imageAlt="Compass illustration for ventures"
        />

        <VentureList />

        <Equity />

        <WorkWithUs />

        <Footer />

        <FooterBottom />
      </div>
    </main>
  )
}
