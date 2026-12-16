"use client"

import Image from "next/image"
import { useState } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { IconButton } from "@/components/ui/icon-button"
import { partners } from "@/lib/editorial"

export function ProjectSpotlight({ className }: { className?: string }) {
  const [index, setIndex] = useState(0)
  const project = partners[index]

  return (
    <section className={className} aria-label="Partner projects">
      <div className="md:col-span-6 lg:col-span-5">
        <h2 className="text-h2">What we’ve built</h2>
        <div aria-live="polite" className="mt-28 md:mt-40">
          <p className="text-label uppercase tracking-wider text-brand-primary">{project.industry}</p>
          <h3 className="mt-8 text-h3">
            <a href={project.href} className="inline-flex items-center gap-8 hover:text-brand-primary">
              {project.name} <ArrowUpRight aria-hidden className="size-20 text-brand-primary" />
            </a>
          </h3>
          <p className="mt-12 text-body-md text-pretty text-text-secondary">{project.body}</p>
        </div>
        <div className="mt-32 flex items-center gap-12">
          {[ArrowLeft, ArrowRight].map((Icon, i) => (
            <IconButton key={i} aria-label={i ? "Next project" : "Previous project"}
              icon={<Icon className="size-20" />} className="size-44!"
              onClick={() => setIndex(current => (current + (i ? 1 : -1) + partners.length) % partners.length)} />
          ))}
          <span className="ml-8 text-body-sm tabular-nums text-text-secondary">{index + 1} / {partners.length}</span>
        </div>
      </div>
      <div className="relative aspect-video overflow-hidden rounded-xs border border-text-primary/10 bg-surface-primary md:col-span-6 lg:col-span-7">
        <Image key={project.image} src={project.image} alt={project.name + " dashboard"} fill sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover object-top grayscale" />
      </div>
    </section>
  )
}
