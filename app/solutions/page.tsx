import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { Directory } from "@/components/sections/directory"
import { Implementation } from "@/components/sections/groundwork/implementation"
import { products } from "@/lib/site-map"
const href = "/solutions"
export const metadata = pageMetadata(href)

export default function Page() {
  return (
    <SectionPage href={href}>
      <Directory covers={["factory", "knowledge"]} title="What does your team need?" items={products} />
      <Implementation />
    </SectionPage>
  )
}
