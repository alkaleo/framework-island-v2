import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { VentureList } from "@/components/sections/ventures/venture-list"
import { Equity } from "@/components/sections/ventures/equity"
import { WorkWithUs } from "@/components/sections/ventures/work-with-us"

const href = "/company/studio"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <VentureList />
      <Equity />
      <WorkWithUs />
    </SectionPage>
  )
}
