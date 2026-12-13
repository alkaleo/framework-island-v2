import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { Directory } from "@/components/sections/directory"
import { ResourcesTabs } from "@/components/sections/resources/resources-tabs"
import { research } from "@/components/sections/page-content"

const href = "/resources/research"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <Directory covers={["study", "metrics"]} title="Questions we’re investigating" items={research} />
      <ResourcesTabs only="blog" newsletters={[]} />
    </SectionPage>
  )
}
