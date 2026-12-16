import { Details, Invitation } from "./field-guide"
import { drafts } from "@/lib/drafts"
import type { ReactNode } from "react"
import { Footer } from "./footer"
import { FooterBottom } from "./footer-bottom"
import { InnerPageHero } from "./inner-page-hero"
import { Navigation } from "./navigation"
import { TextLink } from "@/components/ui/link"
import { groups, sections } from "@/lib/site-map"

// Temporary artwork from the existing engraving set. Override per route as new assets arrive.
const illustrations: Record<string, string> = {
  "/solutions": "/images/hero/hero-platform.webp",
  "/company": "/images/hero/hero-company.webp",
  "/company/studio": "/images/hero/hero-ventures.webp",
  "/company/agency": "/images/hero/hero-groundwork.webp",
  "/company/focus-areas": "/images/hero/hero-city.webp",
  "/resources": "/images/hero/hero-resources.webp",
}

export function destination(href: string) {
  const page = sections.find(item => item.href === href)
  if (!page) throw new Error(`Missing page content for ${href}`)
  return page
}

export function pageMetadata(href: string) {
  const { label, description } = destination(href)
  return { title: label, description, alternates: { canonical: href } }
}

export function SectionPage({ href, children }: { href: string; children: ReactNode }) {
  const draft = drafts[href]
  const page = destination(href)
  const group = groups.find(item => href === item.href || href.startsWith(item.href + "/"))!
  const parent = href.slice(0, href.lastIndexOf("/"))
  const back = parent && parent !== group.href ? destination(parent) : group
  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <div className="mx-auto max-w-1600 overflow-x-hidden px-0 lg:px-40">
        <Navigation />
        <InnerPageHero variant="inner" title={draft?.title ?? page.label + "."}
          eyebrow={draft ? page.label : back.label}
          description={draft?.description ?? page.description}
          imageSrc={illustrations[href] ?? illustrations[parent] ?? illustrations[group.href]}
          imageAlt="" />
        {draft?.section && <Details data={draft.section} />}
        {children}
        {draft?.cta && <Invitation data={draft.cta} />}
        {parent && (
          <nav aria-label="Parent page" className="px-20 pb-48 md:px-60 md:pb-60">
            <TextLink href={back.href}>Back to {back.label}</TextLink>
          </nav>
        )}
        <Footer />
        <FooterBottom />
      </div>
    </main>
  )
}
