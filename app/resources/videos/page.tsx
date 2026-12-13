import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { Directory } from "@/components/sections/directory"
import { videos } from "@/components/sections/page-content"

const href = "/resources/videos"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <Directory covers={["walkthrough", "interview"]} title="Coming up" items={videos} />
    </SectionPage>
  )
}
