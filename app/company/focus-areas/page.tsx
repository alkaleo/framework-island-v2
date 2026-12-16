import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { Directory } from "@/components/sections/directory"
import { areas } from "@/lib/site-map"
const href = "/company/focus-areas"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <Directory covers={["govtech", "insurance", "care", "makers"]} title="Focus areas" items={areas} />
    </SectionPage>
  )
}
