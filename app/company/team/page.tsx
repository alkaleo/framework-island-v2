import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { CompanyTeam } from "@/components/sections/company/team"
import { CompanyCulture } from "@/components/sections/company/culture"

const href = "/company/team"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <CompanyTeam className="[&_img]:grayscale" />
      <CompanyCulture className="mb-48 md:mb-72" />
    </SectionPage>
  )
}
