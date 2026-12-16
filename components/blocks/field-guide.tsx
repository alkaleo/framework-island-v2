import { Button } from "@/components/ui/button"
import type { Draft } from "@/lib/drafts"
import type { Collection } from "@/lib/editorial"
import { cn } from "@/lib/utils"
import { grid, section, surface, title } from "./site-frame"

export function Details({ data }: { data: Collection }) {
  return (
    <section className={section}>
      <h2 className={title}>{data.title}</h2>
      <ul className={cn("grid gap-32", data.items.length === 2 ? "md:grid-cols-2" : "lg:grid-cols-3")}>
        {data.items.map(item => (
          <li key={item.title} className="border-t border-border pt-24">
            <h3 className="text-h4 text-balance">{item.title}</h3>
            <p className="mt-12 text-body-md text-pretty text-text-secondary">{item.body}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function Invitation({ data }: { data: NonNullable<Draft["cta"]> }) {
  return (
    <section className={cn(grid, surface, "mb-48 items-center bg-text-primary px-20 py-48 text-surface-primary md:mb-72 md:px-60 md:py-80")}>
      <div className="md:col-span-8">
        <h2 className="text-h2 text-balance">{data.title}</h2>
        <p className="mt-12 text-body-lg text-pretty">{data.body}</p>
      </div>
      <Button size="large" variant="strokeAccent" className="md:col-span-4 md:justify-self-end" href={data.href}>{data.label}</Button>
    </section>
  )
}
