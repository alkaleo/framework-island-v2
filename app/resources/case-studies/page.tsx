import { ProjectSpotlight } from "@/components/sections/home/project-spotlight"
import { grid, section } from "@/components/blocks/site-frame"
import { cn } from "@/lib/utils"
import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { ResourcesTabs } from "@/components/sections/resources/resources-tabs"

const href = "/resources/case-studies"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <ProjectSpotlight className={cn(grid, section, "items-center")} />
      <ResourcesTabs only="case-studies" newsletters={[]} />
    </SectionPage>
  )
}
