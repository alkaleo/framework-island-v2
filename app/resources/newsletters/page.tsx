import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { ResourcesTabs } from "@/components/sections/resources/resources-tabs"
import { getFilterFmPosts } from "@/lib/substack"
const href = "/resources/newsletters"
export const metadata = pageMetadata(href)

export default async function Page() {
  return (
    <SectionPage href={href}>
      <ResourcesTabs only="newsletters" newsletters={await getFilterFmPosts()} />
    </SectionPage>
  )
}
