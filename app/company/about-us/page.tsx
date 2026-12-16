import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { CompanyMission } from "@/components/sections/company/mission"
import { CompanyPrinciples } from "@/components/sections/company/principles"
import { Directory } from "@/components/sections/directory"
import { company } from "@/lib/site-map"
const href = "/company/about-us"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <CompanyMission className="bg-brand-primary/5 lg:rounded-lg" />
      <CompanyPrinciples />
      <Directory covers={["studio", "agency", "focus", "team"]} title="How we work" items={company.filter(item => item.href !== href)} />
    </SectionPage>
  )
}
