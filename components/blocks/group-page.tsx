import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { drafts } from "@/lib/drafts"
import { groups, company, products, resources } from "@/lib/site-map"
import { cn } from "@/lib/utils"
import { Footer } from "./footer"
import { FooterBottom } from "./footer-bottom"
import { Navigation } from "./navigation"
import { band, dark, GuideShelf, heading, Invitation } from "./field-guide"

const [solutionsGroup, companyGroup, resourcesGroup] = groups
const directories = {
  solutions: { group: solutionsGroup, tone: "bg-sage", links: products, descriptions: ["Turn a workflow or product idea into working software.","Give AI the company knowledge it needs to work in context."] },
  company: { group: companyGroup, tone: "bg-paper", links: company, descriptions: ["Co-build a software company with our team.","Product engineering for existing businesses.","GovTech, Insurance, Elder Care, and Maker Spaces.","Meet the people building with our partners.","Get to know Framework Island and the studio model."] },
  resources: { group: resourcesGroup, tone: dark, links: resources, descriptions: ["Watch walkthroughs and demos.","Explore projects and the problems behind them.","Read findings and longer-form analysis.","Find practical steps to work through with your team.","Read articles and perspectives.","Browse editions and updates."] },
}

type Category = keyof typeof directories

export function groupMetadata(category: Category) {
  const { group } = directories[category]
  return { title: group.label, description: drafts[group.href].description, alternates: { canonical: group.href } }
}

export function GroupPage({ category }: { category: Category }) {
  const { group, tone, links, descriptions } = directories[category]
  const draft = drafts[group.href]
  const library = category === "resources"
  return (
    <main className="mx-auto max-w-1600 bg-surface-primary text-text-primary lg:px-40">
      <Navigation />
      <section className={cn(band, tone, "lg:rounded-md")}>
        <h1 className="text-display">{group.label}</h1>
        <p className={cn("mt-16 text-h3 italic", library ? "text-sprout" : "text-brand-primary")}>{draft.title}</p>
        <p className="mt-16 max-w-680 text-body-lg">{draft.description}</p>
      </section>
      <section className={band}>
        <h2 className={heading}>{draft.heading}</h2>
        <div className="grid gap-16 md:grid-cols-2 lg:grid-cols-6">
          {links.map(({ label, href }, i) => (
            <Link key={href} href={href} className={cn("group rounded-sm p-24 transition-colors hover:bg-ink hover:text-surface-primary lg:p-32",
              i % 2 ? "bg-sage" : "bg-paper", links.length === 2 || (links.length === 5 && i >= 3) ? "lg:col-span-3" : "lg:col-span-2")}>
              <h3 className="flex items-center justify-between gap-12 text-h3">{label}
                <ArrowUpRight aria-hidden className="size-20 text-brand-primary group-hover:text-sprout" />
              </h3>
              <p className="mt-12 text-body-md">{descriptions[i]}</p>
            </Link>
          ))}
        </div>
      </section>
      {draft.cta && <Invitation data={draft.cta} />}
      {library && <GuideShelf title="Featured field guides" />}
      <Footer />
      <FooterBottom />
    </main>
  )
}
