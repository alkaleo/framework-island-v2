import { FaqSchema } from "./faq-schema"
import { Button } from "@/components/ui/button"
import { FaqAccordion } from "@/components/ui/faq-accordion"
import { brain, factory } from "@/lib/editorial"
import { contact, products } from "@/lib/site-map"
import { PageLead, SiteFrame } from "./site-frame"
import { Details } from "./field-guide"

export function SolutionPage({ product }: { product: "brain" | "factory" }) {
  const software = product === "factory"
  const data = software ? factory : brain
  const destination = products[software ? 0 : 1]
  return (
    <SiteFrame>
      <PageLead href={destination.href} label={destination.label} heading={data.title}
        accent={data.accent} description={data.description}>
        <div className="mt-32 flex flex-col gap-12 sm:flex-row sm:flex-wrap">
          <Button size="large" href={contact.href} className="w-full! sm:w-fit!" ctaLocation="hero" ctaName="Book a discovery call">Book a discovery call</Button>
          <Button size="large" href="#process" variant="stroke" className="w-full! sm:w-fit!">See how it works</Button>
        </div>
      </PageLead>
      <Details data={data.intro} mode={software ? "cards" : "list"} />
      <Details data={data.steps} mode="process" />
      {software && <Details data={factory.together} />}
      <Details data={data.difference} mode={software ? "difference" : "cards"} />
      {software && <FaqSchema items={factory.faq} />}
      {software && <FaqAccordion split items={factory.faq} eyebrow="" />}
    </SiteFrame>
  )
}
