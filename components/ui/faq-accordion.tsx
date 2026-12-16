"use client"

import { useId, useState } from "react"

import { cn } from "@/lib/utils"

export type FaqItem = {
  question: string
  answer: string
  /** Hyperlinks the first occurrence of `text` within `answer`. `answer` stays plain text for JSON-LD. */
  answerLink?: {
    text: string
    href: string
  }
}

function renderAnswer(item: FaqItem) {
  if (!item.answerLink) {
    return item.answer
  }

  const { text, href } = item.answerLink
  const index = item.answer.indexOf(text)
  if (index === -1) {
    return item.answer
  }

  const before = item.answer.slice(0, index)
  const after = item.answer.slice(index + text.length)

  return (
    <>
      {before}
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-brand-primary underline-offset-4 hover:underline"
      >
        {text}
      </a>
      {after}
    </>
  )
}

type FaqAccordionProps = {
  split?: boolean
  eyebrow?: string
  heading?: string
  items: FaqItem[]
  className?: string
}

export function FaqAccordion({
  split = false,
  eyebrow = "FAQ",
  heading = "Common questions",
  items,
  className,
}: FaqAccordionProps) {
  return (
    <section className={cn("w-full px-20 py-48 md:px-60", split ? "md:py-72 lg:py-120" : "md:py-120", className)}>
      <div className={split ? "grid gap-24 lg:grid-cols-12 lg:gap-32" : "flex flex-col gap-24 md:gap-40"}>
        <div className={cn("flex flex-col gap-8", split && "lg:col-span-5")}>
          {eyebrow && <p className="text-body-md text-brand-primary">{eyebrow}</p>}
          <h2 className="text-h2 text-text-primary">{heading}</h2>
        </div>

        <div className={cn("flex flex-col divide-y divide-border border-t border-border", split && "lg:col-span-7")}>
          {items.map((item) => (
            <FaqRow key={item.question} item={item} split={split} />
          ))}
        </div>
      </div>
    </section>
  )
}

function FaqRow({ item, split }: { item: FaqItem; split: boolean }) {
  const [open, setOpen] = useState(false)
  const id = useId()
  const stroke = "absolute h-2 w-16 rounded-full bg-current"

  return (
    <div>
      <h3>
        <button type="button" aria-expanded={open} aria-controls={id}
          onClick={() => setOpen(value => !value)}
          className={cn(
            "flex w-full cursor-pointer items-center justify-between gap-16 text-left text-body-lg transition-colors hover:text-brand-primary focus-visible:outline-brand-primary",
            split ? "py-12 md:py-16" : "py-20 md:py-24",
            open && "text-brand-primary"
          )}>
          {item.question}
          <span aria-hidden className="relative grid size-20 shrink-0 place-items-center text-brand-primary">
            <span className={stroke} />
            <span className={cn(stroke, "motion-safe:transition-transform motion-safe:duration-300 motion-safe:ease-in-out", open ? "rotate-0" : "rotate-90")} />
          </span>
        </button>
      </h3>
      <div id={id} inert={!open} className={cn(
        "grid motion-safe:transition-all motion-safe:duration-300 motion-safe:ease-in-out",
        open ? "grid-rows-expanded opacity-100" : "grid-rows-collapsed opacity-0"
      )}>
        <div className="min-h-0 overflow-hidden">
          <p className="max-w-720 pb-24 text-body-md text-text-secondary">{renderAnswer(item)}</p>
        </div>
      </div>
    </div>
  )
}
