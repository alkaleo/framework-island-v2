import { ContentCard } from "@/components/cards/content-card"
import { SideCard } from "@/components/cards/side-card"
import { engraving, VisualPlaceholder, type VisualKey } from "@/components/blocks/visual-placeholder"
import type { Destination } from "@/lib/site-map"
import { cn } from "@/lib/utils"

type Entry = Pick<Destination, "label" | "description"> & { href?: string }
type DirectoryProps = {
  title: string
  items: readonly Entry[]
  visual?: VisualKey
  covers?: readonly VisualKey[]
}

export function Directory({ title, items, visual, covers }: DirectoryProps) {
  return (
    <section className="w-full px-20 py-48 md:px-60 md:py-72 lg:py-96">
      <div className="flex flex-col gap-32 md:gap-40">
        <h2 className="text-h2 text-text-primary">{title}</h2>
        <div className="grid grid-cols-1 gap-32 md:grid-cols-2 md:gap-40">
          {visual && <VisualPlaceholder visual={visual} tall />}
          <div className={visual ? "flex flex-col justify-center gap-24" : "contents"}>
            {items.map(({ label, description, href }, index) => {
              const cover = covers?.[index]
              if (cover && href) {
                return <ContentCard key={href} variant="illustrated" layout="path" title={label}
                  imageSrc={engraving(cover)} description={description} href={href} />
              }
              return (
                <div key={label} className="flex min-w-0 flex-col gap-20">
                  {cover && <VisualPlaceholder visual={cover} />}
                  <SideCard title={label} description={description}
                    className={cn(!cover && (!visual || index > 0) ? "border-t border-border pt-24" : undefined)}
                    href={href} ctaLabel={href ? `Explore ${label}` : undefined} />
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
