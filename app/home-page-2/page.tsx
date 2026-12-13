import type { Metadata } from "next"
import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { Navigation } from "@/components/blocks/navigation"
import { ComparisonV2 } from "@/components/sections/home-v2/comparison-v2"
import { HeroV2 } from "@/components/sections/home-v2/hero-v2"
import { PreviewBanner } from "@/components/sections/home-v2/preview-banner"
import { RolesV2 } from "@/components/sections/home-v2/roles-v2"
import { PlatformV2 } from "@/components/sections/home-v2/platform-v2"
import { Portfolio } from "@/components/sections/home/portfolio"
import { Work } from "@/components/sections/home/work"

export const metadata: Metadata = {
  title: "Home",
  description:
    "Framework Island — venture studio building AI-powered companies on shared infrastructure.",
}

export default function HomePageV2() {
  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <PreviewBanner />

      <div className="mx-auto max-w-1600 px-0 lg:px-40">
        <Navigation />

        <HeroV2 />

        <ComparisonV2 />

        <PlatformV2 />

        <Portfolio />

        <RolesV2 />

        <Work />

        <Footer />

        <FooterBottom />
      </div>
    </main>
  )
}
