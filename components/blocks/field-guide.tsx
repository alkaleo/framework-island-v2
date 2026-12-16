import { Button } from "@/components/ui/button"
import type { Draft } from "@/lib/drafts"
import type { Collection } from "@/lib/editorial"
import { cn } from "@/lib/utils"
import { grid, section, surface, title } from "./site-frame"

type Mode = "cards" | "list" | "process" | "difference"

export function Details({ data, mode = "cards" }: { data: Collection; mode?: Mode }) {
  const process = mode === "process"
  const split = process
  const columns = data.items.length === 2 || mode === "list" ? "md:grid-cols-2" : "lg:grid-cols-3"
  const List = process ? "ol" : "ul"

  return (
    <section id={process ? "process" : undefined} className={cn(section,
      split && "grid gap-24 lg:grid-cols-12 lg:gap-32",
      process && surface, process && "bg-text-primary text-surface-primary",
      mode === "difference" && surface, mode === "difference" && "bg-brand-primary/5")}>
      <h2 className={split ? "self-start text-h2 text-balance lg:sticky lg:top-48 lg:col-span-4" : title}>{data.title}</h2>
      <List className={split ? "lg:col-span-7 lg:col-start-6" : cn("grid gap-32", columns)}>
        {data.items.map(({ title: name, body }, i) => (
          <li key={name} className={cn("border-t pt-24",
            process ? "grid grid-cols-12 gap-12 border-surface-primary/25" : "border-border",
            split && "pb-24 last:pb-0",
            mode === "list" && i === data.items.length - 1 && "md:col-span-2",
            data.items.length === 5 && !split && mode !== "list" && i === data.items.length - 1 && "lg:col-span-2")}>
            {process && <span className="text-body-lg text-brand-secondary">{String(i + 1).padStart(2, "0")}</span>}
            <div className={process ? "col-span-11 pl-8" : undefined}>
              <h3 className="text-h4 text-balance">{name}</h3>
              <p className={cn("mt-12 text-body-md text-pretty", process ? "text-surface-primary/80" : "text-text-secondary")}>{body}</p>
            </div>
          </li>
        ))}
      </List>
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
