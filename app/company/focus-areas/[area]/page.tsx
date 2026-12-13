import { notFound } from "next/navigation"
import { SectionPage, pageMetadata } from "@/components/blocks/section-page"
import { Directory } from "@/components/sections/directory"
import { areas, products } from "@/lib/site-map"

type Props = { params: Promise<{ area: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return areas.map(({ href }) => ({ area: href.split("/").pop()! }))
}

async function resolveArea(params: Props["params"]) {
  const { area } = await params
  return areas.find(item => item.href === "/company/focus-areas/" + area) ?? notFound()
}

export async function generateMetadata({ params }: Props) {
  return pageMetadata((await resolveArea(params)).href)
}

export default async function Page({ params }: Props) {
  const area = await resolveArea(params)
  return (
    <SectionPage href={area.href}>
      <Directory visual={area.visual} title="Example workflows"
        items={area.examples.map(([label, description]) => ({ label, description }))} />
      <Directory title="Explore solutions" items={products} />
    </SectionPage>
  )
}
