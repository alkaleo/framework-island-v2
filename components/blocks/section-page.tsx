import { Details, Invitation } from "./field-guide"
import { drafts } from "@/lib/drafts"
import type { ReactNode } from "react"
import { PageLead, SiteFrame } from "./site-frame"
import { TextLink } from "@/components/ui/link"
import { groups, sections } from "@/lib/site-map"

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
    <SiteFrame>
      <PageLead href={href} heading={draft?.title ?? page.label} label={draft ? page.label : back.label}
        description={draft?.description ?? page.description} />
      {draft?.section && <Details data={draft.section} />}
      {children}
      {draft?.cta && <Invitation data={draft.cta} />}
      {parent && (
        <nav aria-label="Parent page" className="px-20 pb-48 md:px-60 md:pb-60">
          <TextLink href={back.href}>Back to {back.label}</TextLink>
        </nav>
      )}
    </SiteFrame>
  )
}
