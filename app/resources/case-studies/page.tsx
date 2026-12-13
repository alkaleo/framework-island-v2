import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { ResourcesTabs } from "@/components/sections/resources/resources-tabs"

const href = "/resources/case-studies"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <ResourcesTabs only="case-studies" newsletters={[]} />
    </SectionPage>
  )
}
