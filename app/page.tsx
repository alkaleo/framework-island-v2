import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { EditorialPage } from "@/components/blocks/editorial-page"
import { band, Drawing, GuideShelf, heading } from "@/components/blocks/field-guide"
import { PartnerStories } from "@/components/sections/home/partner-stories"
import { Button } from "@/components/ui/button"
import { homeContent } from "@/lib/editorial"
import { company } from "@/lib/site-map"
import { cn } from "@/lib/utils"

export const metadata = {
  title: "Framework Island | " + homeContent.title + " " + homeContent.accent,
  description: homeContent.description,
}

const paths = [
  { ...company[1], art: "agency", body: "Product engineering for existing businesses." },
  { ...company[0], art: "studio", body: "Co-build a software company with our team." },
] as const

export default function HomePage() {
  return (
    <EditorialPage lead={homeContent} faq={homeContent.faq}>
      <section className={band}>
        <h2 className={heading}>Two ways to build with us.</h2>
        <div className="grid gap-16 md:grid-cols-2">
          {paths.map(({ label, href, body, art }) => (
            <Link href={href} key={href} className={cn("group relative isolate flex min-h-180 flex-col justify-end overflow-hidden rounded-sm p-24 text-surface-primary lg:min-h-240 lg:p-32", art === "studio" ? "bg-brand-primary" : "bg-pine")}>
              <Drawing art={art} className="absolute! inset-y-0 right-0 -z-10 w-1/2 opacity-40 transition-transform motion-safe:group-hover:scale-110" />
              <ArrowUpRight aria-hidden className="absolute top-20 right-20 size-24" />
              <h3 className="text-h2">{label}</h3>
              <p className="mt-8 max-w-300 text-body-md text-pretty">{body}</p>
            </Link>
          ))}
        </div>
      </section>
      <PartnerStories />
      <GuideShelf title={<>Resources to become <span className="block text-sprout">AI Native</span></>}>
        <p className="max-w-300 text-body-md">Guides for teams building AI into how they work.</p>
      </GuideShelf>
      <section className={cn(band, "pb-0! md:pb-0!")}>
        <div className="grid items-center gap-28 rounded-sm bg-sage p-24 md:grid-cols-2 md:p-48">
          <div>
            <h2 className="text-h2 text-balance">See Groundwork in action.</h2>
            <p className="my-24 max-w-460 text-body-lg">Groundwork pairs a company brain that gives AI your team’s context safely with a harness that guides and checks how it works.</p>
            <Button href="/groundwork" size="large" className="max-w-full">Explore Groundwork</Button>
          </div>
          <div className="relative aspect-video">
            <Image src="/images/hero/hero-groundwork.webp" alt="" fill sizes="(min-width: 768px) 40vw, 90vw" className="object-contain mix-blend-multiply" />
          </div>
        </div>
      </section>
    </EditorialPage>
  )
}
