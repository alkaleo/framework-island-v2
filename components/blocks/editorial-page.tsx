import type { ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { FaqAccordion, type FaqItem } from "@/components/ui/faq-accordion"
import { brain, factory, homeContent } from "@/lib/editorial"
import { company, contact } from "@/lib/site-map"
import { cn } from "@/lib/utils"
import { Footer } from "./footer"
import { FooterBottom } from "./footer-bottom"
import { Navigation } from "./navigation"
import { band, Details, Drawing } from "./field-guide"

type Lead = Pick<typeof homeContent, "title" | "accent" | "description">

export function EditorialPage({ lead, art, faq, children }: {
  lead: Lead
  art?: "brain" | "factory"
  faq?: FaqItem[]
  children: ReactNode
}) {
  const Heading = art ? "text-h1" : "text-display"
  const actions = art
    ? [{ label: "See how it works", href: "#process" }, { label: "Book a discovery call", href: contact.href }]
    : [{ label: "Build a company with us", href: company[0].href }, { label: "Learn more about us", href: company[4].href }]
  return (
    <main className="mx-auto max-w-1600 bg-surface-primary text-text-primary lg:px-40">
      <Navigation />
      <section className={cn(band, "grid items-center gap-32 bg-paper lg:rounded-md",
        art ? "lg:grid-cols-5 lg:gap-48" : "text-center")}>
        <div className={art ? "lg:col-span-3" : "mx-auto"}>
          <h1 className={cn(Heading, "text-balance")}>
            {lead.title} <em className="block text-brand-primary">{lead.accent}</em>
          </h1>
          <p className={cn("mt-20 max-w-620 text-pretty text-body-lg text-text-secondary", !art && "mx-auto")}>{lead.description}</p>
          <div className={cn("mt-28 flex flex-col gap-8 sm:flex-row sm:flex-wrap sm:gap-12", !art && "justify-center")}>
            {actions.map(({ label, href }, i) => (
              <Button key={href} size="large" href={href} variant={i === Number(Boolean(art)) ? "fill" : "stroke"}
                className="w-full! sm:w-fit!" ctaName={label} ctaLocation="hero">{label}</Button>
            ))}
          </div>
        </div>
        {art && <Drawing art={art} className="aspect-video w-full rounded-sm bg-ink p-16 text-sprout sm:mx-auto sm:max-w-540 lg:col-span-2 lg:aspect-auto lg:h-320" />}
      </section>
      {children}
      {faq && <>
        <FaqAccordion items={faq} heading={art ? "FAQs" : "Common questions"} eyebrow="" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.map(({ question, answer }) => ({
            "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
          })),
        }).replace(/</g, "\\u003c") }} />
      </>}
      <Footer />
      <FooterBottom />
    </main>
  )
}

export function SolutionPage({ product }: { product: "brain" | "factory" }) {
  const data = product === "brain" ? brain : factory
  return (
    <EditorialPage lead={data} art={product} faq={product === "factory" ? factory.faq : undefined}>
      <Details data={data.intro} mode={product === "brain" ? "list" : "cards"} />
      <Details data={data.steps} mode={product === "brain" ? "steps" : "rows"} />
      {product === "factory" && <Details data={factory.together} mode="together" />}
      <Details data={data.difference} mode="difference" />
    </EditorialPage>
  )
}
