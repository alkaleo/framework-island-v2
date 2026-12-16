import { guides } from "@/lib/editorial"
import { ContentCard } from "@/components/cards/content-card"
import { cn } from "@/lib/utils"
import { section, title } from "@/components/blocks/site-frame"

const guideImages = {
  brain: "/images/hero/hero-platform.webp",
  factory: "/images/illustrations/02.webp",
  orbit: "/images/illustrations/08.webp",
}

export function GuideShelf({ heading, className }: { heading: string; className?: string }) {
  return (
    <section className={cn(section, className)}>
      <h2 className={title}>{heading}</h2>
      <div className="grid gap-16 md:grid-cols-3 md:gap-32">
        {guides.map(guide => (
          <ContentCard key={guide.href} variant="illustrated" layout="guide" title={guide.title}
            description={guide.body} href={guide.href} imageSrc={guideImages[guide.art]} />
        ))}
      </div>
    </section>
  )
}
