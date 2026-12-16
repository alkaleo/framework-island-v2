import { SolutionPage } from "@/components/blocks/editorial-page"
import { brain } from "@/lib/editorial"
import { products } from "@/lib/site-map"

const product = products[1]
export const metadata = {
  title: product.label,
  description: brain.description,
  alternates: { canonical: product.href },
}

export default function Page() {
  return <SolutionPage product="brain" />
}
