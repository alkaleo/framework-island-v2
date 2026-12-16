"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { partners } from "@/lib/editorial"
import { band } from "@/components/blocks/field-guide"
import { cn } from "@/lib/utils"

export function PartnerStories() {
  const [index, setIndex] = useState(0)
  const partner = partners[index]
  return (
    <section className={cn(band, "bg-paper lg:rounded-md")} aria-label="Partner projects">
      <div className="mb-24 flex flex-wrap items-center justify-between gap-16 md:mb-40">
        <h2 className="text-h2">What we’ve built</h2>
        <div className="flex items-center gap-8">
          <span className="mr-8 text-body-sm">{index + 1} / {partners.length}</span>
          {[ArrowLeft, ArrowRight].map((Icon, i) => (
            <button type="button" key={i} aria-label={i ? "Next project" : "Previous project"}
              className="grid size-44 cursor-pointer place-items-center rounded-full bg-surface-primary text-brand-primary transition-colors hover:bg-brand-primary hover:text-surface-primary"
              onClick={() => setIndex(current => (current + (i ? 1 : -1) + partners.length) % partners.length)}>
              <Icon className="size-20" />
            </button>
          ))}
        </div>
      </div>
      <div className="grid gap-16 md:grid-cols-2" aria-live="polite">
        <a href={partner.href} className="group flex flex-col items-start gap-20 rounded-sm bg-sage p-24 md:p-40">
          <span className="text-label uppercase tracking-wider text-brand-primary">{partner.industry}</span>
          <p className="mb-20 text-h3 text-balance">{partner.body}</p>
          <h3 className="mt-auto flex items-center gap-8 text-h4 group-hover:text-brand-primary">{partner.name}<ArrowUpRight className="size-20" /></h3>
        </a>
        <div className="relative aspect-video overflow-hidden rounded-sm bg-ink md:aspect-auto md:min-h-340">
          <Image key={partner.image} src={partner.image} alt={partner.name} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-contain p-16 md:p-32" />
        </div>
      </div>
    </section>
  )
}
