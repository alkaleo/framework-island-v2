import { Invitation } from "./field-guide"
import { SiteFrame, PageLead, section, grid, surface } from "./site-frame"
import { GuideShelf } from "@/components/sections/resources/guide-shelf"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { drafts } from "@/lib/drafts"
import { groups, company, products, resources } from "@/lib/site-map"
import { cn } from "@/lib/utils"

const [solutionsGroup, companyGroup, resourcesGroup] = groups
const directories = {
  solutions: { group: solutionsGroup, links: products, descriptions: ["Turn a workflow or product idea into working software.","Give AI the company knowledge it needs to work in context."] },
  company: { group: companyGroup, links: company, descriptions: ["Co-build a software company with our team.","Product engineering for existing businesses.","GovTech, Insurance, Elder Care, and Maker Spaces.","Meet the people building with our partners.","Get to know Framework Island and the studio model."] },
  resources: { group: resourcesGroup, links: resources, descriptions: ["Watch walkthroughs and demos.","Explore projects and the problems behind them.","Read findings and longer-form analysis.","Find practical steps to work through with your team.","Read articles and perspectives.","Browse editions and updates."] },
}

type Category = keyof typeof directories

export function groupMetadata(category: Category) {
  const { group } = directories[category]
  return { title: group.label, description: drafts[group.href].description, alternates: { canonical: group.href } }
}

export function GroupPage({ category }: { category: Category }) {
  const { group, links, descriptions } = directories[category]
  const draft = drafts[group.href]
  return (
    <SiteFrame>
      <PageLead href={group.href} label={group.label} heading={draft.title} description={draft.description} />
      <section className={cn(section, grid, "items-start")}>
        <h2 className="text-h2 text-balance md:col-span-5">{draft.heading}</h2>
        <div className="md:col-span-7">
          {links.map(({ label, href }, i) => (
            <Link key={href} href={href} className="group flex items-center justify-between gap-20 border-t border-border py-16 last:border-b hover:text-brand-primary">
              <div>
                <h3 className="text-h3">{label}</h3>
                <p className="mt-8 text-body-md text-pretty text-text-secondary">{descriptions[i]}</p>
              </div>
              <ArrowUpRight aria-hidden className="size-24 shrink-0 text-brand-primary motion-safe:transition-transform group-hover:translate-x-2 group-hover:-translate-y-2" />
            </Link>
          ))}
        </div>
      </section>
      {draft.cta && <Invitation data={draft.cta} />}
      {category === "resources" && <GuideShelf heading="Featured field guides" className={cn(surface, "mb-48 bg-brand-primary/5 md:mb-72")} />}
    </SiteFrame>
  )
}
