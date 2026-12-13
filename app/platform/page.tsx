import type { Metadata } from "next"
import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { InnerPageHero } from "@/components/blocks/inner-page-hero"
import { Navigation } from "@/components/blocks/navigation"
import {
  PlatformCodeLayer,
  PlatformCultureLayer,
  PlatformFrameworksLayer,
} from "@/components/sections/platform/platform-layer"
import { platformOverviewIntro } from "@/components/sections/platform/platform-page-data"

export const metadata: Metadata = {
  title: "Platform",
  description:
    "The shared technology, operations, and culture layer that powers every Framework Island venture from day one.",
}

export default function PlatformPage() {
  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <div className="mx-auto max-w-1600 overflow-x-hidden px-0 lg:px-40">
        <Navigation />

        <InnerPageHero
          variant="inner"
          title="platform."
          description={platformOverviewIntro}
          hideDescriptionOnMobile
          imageSrc="/images/hero/hero-platform.webp"
          imageAlt="Platform page hero illustration"
        />

        <PlatformCodeLayer />

        <PlatformFrameworksLayer />

        <PlatformCultureLayer />

        <Footer />

        <FooterBottom />
      </div>
    </main>
  )
}
