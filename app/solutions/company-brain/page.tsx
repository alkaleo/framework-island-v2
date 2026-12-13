import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { Directory } from "@/components/sections/directory"
import { knowledge } from "@/components/sections/page-content"
import { resources } from "@/lib/site-map"

const href = "/solutions/company-brain"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <Directory visual="knowledge" title="How an answer earns trust" items={knowledge} />
      <Directory title="Explore related work" items={resources.filter(item => item.href === "/resources/case-studies" || item.href === "/resources/checklists")} />
    </SectionPage>
  )
}
