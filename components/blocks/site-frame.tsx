import type { ReactNode } from "react"
import Image from "next/image"
import { HeadingEnd } from "@/components/ui/heading-end"
import { cn } from "@/lib/utils"
import { Navigation } from "./navigation"
import { Footer } from "./footer"
import { FooterBottom } from "./footer-bottom"

export const section = "w-full px-20 py-48 md:px-60 md:py-72 lg:py-120"
export const surface = "lg:rounded-lg"
export const grid = "grid gap-32 md:grid-cols-12"
export const title = "mb-32 text-h2 text-balance md:mb-48"

const artwork: Record<string, string> = {
  "/solutions": "hero/hero-platform",
  "/solutions/software-factory": "illustrations/03",
  "/solutions/company-brain": "hero/hero-platform",
  "/company": "hero/hero-company",
  "/company/studio": "illustrations/04",
  "/company/agency": "illustrations/03",
  "/company/focus-areas": "hero/hero-ventures",
  "/company/team": "illustrations/operators",
  "/company/about-us": "illustrations/founders",
  "/resources": "hero/hero-resources",
  "/resources/videos": "illustrations/05",
  "/resources/blog": "illustrations/08",
  "/resources/newsletters": "hero/hero-resources",
  "/resources/checklists": "illustrations/02",
  "/resources/case-studies": "illustrations/investors",
  "/resources/research": "hero/hero-company",
  "/contact": "hero/hero-contact",
}

export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto w-full max-w-1600 bg-surface-primary text-text-primary lg:px-40">
      <Navigation />
      {children}
      <Footer />
      <FooterBottom />
    </main>
  )
}

type PageLeadProps = {
  href: string
  label: string
  heading: string
  accent?: string
  description?: string
  children?: ReactNode
}

export function PageLead({ href, label, heading, accent, description, children }: PageLeadProps) {
  const image = artwork[href] ?? artwork["/company/focus-areas"]
  return (
    <section className={cn(section, surface, grid, "items-center min-h-600 bg-brand-primary/5 lg:min-h-720")}>
      <div className="min-w-0 md:col-span-8 lg:col-span-7">
        <p className="mb-16 text-label uppercase tracking-wider text-brand-primary">{label}</p>
        <h1 className="text-h1 text-balance">
          {accent ? (
            <>{heading}{" "}<span className="block text-brand-primary"><HeadingEnd text={accent} /></span></>
          ) : <HeadingEnd text={heading} />}
        </h1>
        {description && <p className="mt-24 text-body-lg text-pretty">{description}</p>}
        {children}
      </div>
      <div className="relative h-200 md:col-span-4 md:h-300 lg:col-span-5 lg:h-400">
        <Image src={"/images/" + image + ".webp"} alt="" fill priority
          sizes="(min-width: 1024px) 400px, (min-width: 768px) 300px, 200px"
          className="object-contain mix-blend-multiply" />
      </div>
    </section>
  )
}
