import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { ContentCard } from "@/components/cards/content-card"
import { Button } from "@/components/ui/button"
import { guides, homeContent } from "@/lib/editorial"
import { company } from "@/lib/site-map"
import { cn } from "@/lib/utils"
import { ProjectSpotlight } from "./project-spotlight"

const section = "w-full px-20 py-48 md:px-60 md:py-72 lg:py-120"
const surface = "lg:rounded-lg"
const grid = "grid gap-32 md:grid-cols-12"
const title = "mb-32 text-h2 text-balance md:mb-48"
const [studio, agency, , , about] = company

const paths = [
  { ...agency, image: "/images/illustrations/03.webp", body: "Bring our engineers into your business to build a product or improve a workflow." },
  { ...studio, image: "/images/illustrations/04.webp", body: "Turn a problem you know firsthand into a software company with our team." },
]

const guideImages = {
  brain: "/images/hero/hero-platform.webp",
  factory: "/images/illustrations/02.webp",
  orbit: "/images/illustrations/08.webp",
}

function CityHero() {
  return (
    <section className={cn(surface, "flex min-h-720 flex-col justify-between overflow-hidden bg-brand-primary/5 pt-48 md:pt-80 lg:pt-96")}>
      <div className="grid gap-24 px-20 md:grid-cols-12 md:gap-32 md:px-60">
        <h1 className="text-display text-balance md:col-span-full">
          {homeContent.title}{" "}
          <span className="text-brand-primary xl:block">{homeContent.accent.replace(/\.$/, "")}<span className="text-brand-secondary">.</span></span>
        </h1>
        <p className="text-body-lg text-pretty md:col-span-10 lg:col-span-8 xl:col-span-6">{homeContent.description}</p>
        <div className="flex flex-col gap-12 sm:flex-row md:col-span-full">
          <Button size="large" href={studio.href} className="w-full! sm:w-fit!" ctaLocation="hero" ctaName="Build a company with us">
            Build a company with us
          </Button>
          <Button size="large" variant="stroke" href={about.href} className="w-full! sm:w-fit!" ctaLocation="hero" ctaName="Learn more about us">
            Learn more about us
          </Button>
        </div>
      </div>
      <div className="relative mt-32 h-200 w-full sm:h-240 lg:h-auto lg:px-20 lg:pb-20">
        <Image src="/images/hero/hero-city-3x.webp" alt="" width={3900} height={900} priority
          sizes="(max-width: 1024px) 1040px, (max-width: 1600px) 100vw, 1480px"
          className="size-full object-cover object-bottom mix-blend-multiply lg:h-auto" />
      </div>
    </section>
  )
}

export function HomeOverview() {
  return (
    <>
      <CityHero />
      <section className={section}>
        <h2 className={title}>Two ways to build with us</h2>
        <div className="grid gap-32 sm:grid-cols-2 lg:gap-64">
          {paths.map(path => (
            <ContentCard key={path.href} variant="illustrated" layout="path" title={path.label}
              description={path.body} href={path.href} imageSrc={path.image} />
          ))}
        </div>
      </section>
      <ProjectSpotlight className={cn(section, surface, grid, "items-center bg-brand-primary/5")} />
      <section className={section}>
        <h2 className={title}>Resources to become AI Native</h2>
        <div className="grid gap-16 md:grid-cols-3 md:gap-32">
          {guides.map(guide => (
            <ContentCard key={guide.href} variant="illustrated" layout="guide" title={guide.title}
              description={guide.body} href={guide.href} imageSrc={guideImages[guide.art]} />
          ))}
        </div>
      </section>
      <section className={cn(section, surface, grid, "items-center bg-text-primary text-surface-primary")}>
        <div className="md:col-span-6">
          <h2 className="text-h2 text-balance">See Groundwork in action</h2>
          <p className="mt-20 text-body-lg text-pretty">Groundwork pairs a company brain that gives AI your team’s context safely with a harness that guides and checks how it works.</p>
          <Button href="/groundwork" size="large" variant="strokeAccent" className="mt-32">
            Explore Groundwork <ArrowUpRight aria-hidden className="ml-8 size-20" />
          </Button>
        </div>
        <div className="relative h-260 md:h-300 md:col-span-6 lg:h-360 lg:col-span-5 lg:col-start-8">
          <Image src="/images/hero/hero-groundwork.webp" alt="" fill sizes="(max-width: 768px) 260px, 360px" className="object-contain mix-blend-lighten" />
        </div>
      </section>
    </>
  )
}
