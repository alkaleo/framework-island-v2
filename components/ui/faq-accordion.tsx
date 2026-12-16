import { Plus } from "lucide-react"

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
            <details key={item.question} className={split ? "group py-12 md:py-16" : "group py-20 md:py-24"}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-16 text-body-lg text-text-primary marker:content-none">
                {item.question}
                <Plus
                  className="h-20 w-20 shrink-0 text-brand-primary transition-transform duration-200 ease-out group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="mt-16 max-w-720 font-light text-body-md text-text-secondary">
                {renderAnswer(item)}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
