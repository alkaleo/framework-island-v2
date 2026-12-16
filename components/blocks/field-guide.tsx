import type { ReactNode } from "react"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { guides, type Collection } from "@/lib/editorial"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Draft } from "@/lib/drafts"

export const inset = "px-20 md:px-60"
export const band = cn(inset, "py-48 md:py-80")
export const heading = "text-h2 text-balance mb-24 md:mb-40"
export const dark = "bg-ink text-surface-primary lg:rounded-md"

type Art = typeof guides[number]["art"] | "agency" | "studio"

export function Drawing({ art, className }: { art: Art; className?: string }) {
  return (
    <div aria-hidden="true" className={cn("relative flex items-center justify-center overflow-hidden", className)}>
      <div className="drawing-grid absolute inset-0 opacity-30" />
      <svg viewBox="-150 -90 300 180" className="relative size-full" stroke="currentColor" fill="none">
        {art === "brain" && <>
          {Array.from({ length: 10 }, (_, i) => (
            <g key={i} transform={`rotate(${i * 36 + 18})`}>
              <path d="M0 0H43V-14H61" />
              <circle cx="66" cy="-14" r="5" />
            </g>
          ))}
          <rect x="-11" y="-11" width="22" height="22" rx="4" fill="currentColor" />
        </>}
        {art === "factory" && <>
          <path d="M-112 0H-84M-40 0H-22M22 0H40M84 0H112" />
          {[-62, 0, 62].map(x => (
            <g key={x} transform={`translate(${x})`}>
              <rect x="-22" y="-22" width="44" height="44" rx="4" />
              <path d="M-8 0L-2 6L9 -6" strokeWidth="2" />
            </g>
          ))}
          {[-112,112].map(x => <circle key={x} cx={x} r="3" fill="currentColor" />)}
        </>}
        {art === "orbit" && <g transform="rotate(-22)">
          {[1,2,3,4].map(n => <ellipse key={n} rx={n * 26} ry={n * 12} />)}
          <circle r="6" fill="currentColor" /><circle cx="78" r="4" fill="currentColor" />
        </g>}
        {art === "agency" && <>
          {[18,36,54,72].map(r => <circle key={r} r={r} />)}
          <path d="M-96 0H96M0 -88V88" />
        </>}
        {art === "studio" && [-2,-1,0,1,2].map(n => (
          <rect key={n} x={n*36-18} y={-n*26-13} width="36" height="26" />
        ))}
      </svg>
    </div>
  )
}

export function GuideShelf({ title, children }: { title: ReactNode; children?: ReactNode }) {
  return (
    <section className={cn(band, dark)}>
      <div className="mb-32 flex flex-wrap items-end justify-between gap-16">
        <h2 className="text-h2 text-balance">{title}</h2>
        {children}
      </div>
      <div className="grid gap-16 md:grid-cols-3">
        {guides.map(({ title, body, href, art }, index) => (
          <Link href={href} key={title} className={cn("group relative rounded-sm border border-surface-primary/10 p-20 lg:p-32", index ? "bg-ink-raised" : "bg-sprout text-ink")}>
            <ArrowUpRight aria-hidden className="absolute right-20 top-20 size-24" />
            <Drawing art={art} className={cn("my-16 h-120 motion-safe:transition-transform lg:h-180 group-hover:scale-105", index > 0 && "text-sprout")} />
            <h3 className="text-h4">{title}</h3>
            <p className="mt-12 text-body-md">{body}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

type Mode = "cards" | "list" | "steps" | "rows" | "together" | "difference"

export function Details({ data, mode = "cards" }: { data: Collection; mode?: Mode }) {
  const process = mode === "steps" || mode === "rows"
  const split = mode === "list"
  const together = mode === "together"
  const rows = mode === "rows"
  return (
    <section id={process ? "process" : undefined} className={cn(band, process && dark, together && "pb-0! md:pb-0!")}>
      <div className={cn(split && "grid gap-16 lg:grid-cols-3 lg:gap-48", together && "rounded-sm bg-sage p-24 md:p-40")}>
        <h2 className={cn(heading, process && "border-t border-surface-primary/20 pt-24", split && "self-start lg:sticky lg:top-40")}>{data.title}</h2>
        <ol className={cn("grid", split ? "lg:col-span-2" : !rows && "gap-16",
          (together || mode === "cards") && "lg:grid-cols-3",
          (mode === "difference" || mode === "steps") && "md:grid-cols-2")}>
          {data.items.map(({ title, body }, i) => {
            const featured = mode === "difference" && i === data.items.length - 1
            const highlight = mode === "steps" && !i
            return (
              <li key={title} className={cn("grid content-start gap-12",
                split && "border-t border-border py-24",
                rows && "border-t border-surface-primary/20 py-24 md:grid-cols-2 md:gap-40",
                together && "border-t border-ink/20 pt-20",
                !rows && !split && !together && "rounded-sm p-24 lg:p-32",
                mode === "steps" && (highlight ? "bg-sprout text-ink" : "bg-ink-raised"),
                (mode === "cards" || mode === "difference" && !featured) && "bg-paper",
                featured && "bg-sage md:col-span-2 md:grid-cols-2 md:gap-40")}>
                <h3 className="text-h4 text-balance">
                  {(process || together) && <span className={process && !highlight ? "text-sprout" : "text-brand-primary"}>{i + 1}. </span>}
                  {title}
                </h3>
                <p className={cn("text-body-md", !process && "text-text-secondary")}>{body}</p>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

export function Invitation({ data }: { data: NonNullable<Draft["cta"]> }) {
  return (
    <section className={cn(inset, "mb-48 md:mb-80")}>
      <div className="flex flex-wrap items-center justify-between gap-24 rounded-sm bg-sage p-24 md:p-48">
        <div>
          <h2 className="text-h3">{data.title}</h2>
          <p className="mt-8 text-body-md">{data.body}</p>
        </div>
        <Button size="large" href={data.href}>{data.label}</Button>
      </div>
    </section>
  )
}
