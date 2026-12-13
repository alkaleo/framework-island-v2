import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { Directory } from "@/components/sections/directory"
import { PlatformCodeLayer } from "@/components/sections/platform/platform-layer"
import { factory } from "@/components/sections/page-content"

const href = "/solutions/software-factory"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <Directory visual="process" title="From request to release" items={factory} />
      <PlatformCodeLayer />
    </SectionPage>
  )
}
