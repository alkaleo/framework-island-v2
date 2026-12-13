import { Directory } from "@/components/sections/directory"
import { company } from "@/lib/site-map"
import type { Metadata } from "next"
import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { InnerPageHero } from "@/components/blocks/inner-page-hero"
import { Navigation } from "@/components/blocks/navigation"
import { CompanyMission } from "@/components/sections/company/mission"
import { CompanyTeam } from "@/components/sections/company/team"

export const metadata: Metadata = {
  title: "Company",
  description:
    "Meet the team and learn about the mission behind Framework Island — creating and scaling ventures through shared infrastructure.",
}

export default function CompanyPage() {
  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <div className="mx-auto max-w-1600 overflow-x-hidden px-0 lg:px-40">
        <Navigation />

        <InnerPageHero
          variant="inner"
          title="company."
          description="Creating and scaling ventures through a shared company-building platform."
          hideDescriptionOnMobile
          imageSrc="/images/hero/hero-company.webp"
          imageAlt="Etched ring illustration for company"
        />

        <Directory title="Explore the company" items={company} />

        <CompanyMission />

        <CompanyTeam />

        <Footer />

        <FooterBottom />
      </div>
    </main>
  )
}
