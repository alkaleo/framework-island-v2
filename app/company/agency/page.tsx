import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { HowWeWork } from "@/components/sections/groundwork/how-we-work"
import { Approach } from "@/components/sections/groundwork/approach"
import { ResourcesTabs } from "@/components/sections/resources/resources-tabs"

const href = "/company/agency"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <HowWeWork className="bg-brand-primary/5 lg:rounded-lg" />
      <Approach className="mt-48 md:mt-72" />
      <ResourcesTabs only="case-studies" newsletters={[]} />
    </SectionPage>
  )
}
