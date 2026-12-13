import { SideCard } from "@/components/cards/side-card"
import type { Destination } from "@/lib/site-map"

type Entry = Pick<Destination, "label" | "description"> & { href?: string }

export function Directory({ title, items }: { title: string; items: readonly Entry[] }) {
  return (
    <section className="w-full px-20 py-48 md:px-60 md:py-120">
      <div className="flex flex-col gap-32 md:gap-40">
        <h2 className="text-h2 text-text-primary">{title}</h2>
        <div className="grid grid-cols-1 gap-32 md:grid-cols-2 md:gap-40">
          {items.map(({ label, description, href }) => (
            <SideCard key={label} title={label} description={description}
              className="border-t border-border pt-24"
              href={href} ctaLabel={href ? `Explore ${label}` : undefined} />
          ))}
        </div>
      </div>
    </section>
  )
}
