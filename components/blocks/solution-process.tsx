"use client"

import { useState } from "react"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { IconButton } from "@/components/ui/icon-button"
import { cn } from "@/lib/utils"
import type { Collection } from "@/lib/editorial"
import { examples, type Product } from "@/lib/solution-examples"

export function SolutionProcess({ product, steps, className }: {
  product: Product
  steps: Collection
  className?: string
}) {
  const [active, setActive] = useState(0)
  const total = steps.items.length
  const current = examples[product][active]
  return (
    <section id="process" className={className} aria-label={steps.title} aria-roledescription="carousel">
      <h2 className="text-h2 text-balance">{steps.title}</h2>
      <div className="my-24 flex items-center gap-20 md:my-40">
        <div className="flex flex-1 gap-8">
          {steps.items.map((step, index) => (
            <button type="button" key={step.title}
              aria-label={`Step ${index + 1} of ${total}: ${step.title}`}
              aria-current={index === active ? "step" : undefined}
              onClick={() => setActive(index)}
              className="group flex h-44 flex-1 cursor-pointer items-center">
              <span className={cn("h-4 w-full rounded-full transition-colors group-hover:bg-surface-primary",
                index === active ? "bg-brand-secondary" : "bg-surface-primary/25")} />
            </button>
          ))}
        </div>
        <div className="flex gap-8">
          {[ArrowLeft, ArrowRight].map((Icon, index) => (
            <IconButton key={index} icon={<Icon className="size-20" />}
              aria-label={index ? "Next step" : "Previous step"}
              onClick={() => setActive(value => (value + (index ? 1 : -1) + total) % total)}
              className="size-44! border-surface-primary/40! text-surface-primary! hover:bg-surface-primary/10" />
          ))}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true" className="grid items-center gap-24 lg:grid-cols-12 lg:gap-32">
        <div className="grid lg:col-span-5">
          {steps.items.map((step, index) => (
            <div key={step.title} aria-hidden={active !== index}
              className={cn("col-start-1 row-start-1 self-center motion-safe:transition-opacity motion-safe:duration-300",
                active !== index && "pointer-events-none opacity-0 select-none")}>
              <p className="text-label uppercase tracking-wider text-surface-primary/75">Step {index + 1} of {total}</p>
              <h3 className="mt-12 text-h3 text-balance">{step.title}</h3>
              <p className="mt-16 text-body-md text-pretty text-surface-primary/80">{step.body}</p>
            </div>
          ))}
        </div>
        <figure className="flex min-h-320 flex-col rounded-sm bg-surface-primary p-20 text-text-primary md:p-32 lg:col-span-6 lg:col-start-7">
          <figcaption className="flex flex-wrap items-center justify-between gap-8 border-b border-border pb-16 text-label uppercase tracking-wider text-brand-primary">
            <span className="flex items-center gap-8"><span className="size-8 rounded-full bg-brand-secondary" />Example</span>
            {current.stage}
          </figcaption>
          <p className="my-auto py-24 text-h4 text-pretty">{current.summary}</p>
          <dl className="divide-y divide-border border-t border-border">
            {current.fields.map(([label, value]) => (
              <div key={label} className="flex flex-wrap justify-between gap-x-16 py-12 text-body-sm last:pb-0">
                <dt className="text-text-secondary">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </figure>
      </div>
    </section>
  )
}
