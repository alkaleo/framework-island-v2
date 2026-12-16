import { SolutionPage } from "@/components/blocks/editorial-page"
import { factory } from "@/lib/editorial"
import { products } from "@/lib/site-map"

const product = products[0]
export const metadata = {
  title: product.label,
  description: factory.description,
  alternates: { canonical: product.href },
}

export default function Page() {
  return <SolutionPage product="factory" />
}
