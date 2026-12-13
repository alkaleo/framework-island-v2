import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { ResourcesTabs } from "@/components/sections/resources/resources-tabs"

const href = "/resources/checklists"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <ResourcesTabs only="guides" newsletters={[]} />
    </SectionPage>
  )
}
