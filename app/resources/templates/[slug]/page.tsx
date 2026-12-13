import type { Metadata } from "next"
import { notFound } from "next/navigation"

import {
  getAllTemplateSlugs,
  getTemplateDetail,
} from "@/components/sections/resources/resource-detail-data"
import { ResourceDetailShell } from "@/components/sections/resources/resource-detail-shell"

export function generateStaticParams() {
  return getAllTemplateSlugs().map((slug) => ({ slug }))
}

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params
  const detail = getTemplateDetail(slug)
  if (!detail) {
    return { title: "Not found — Framework Island" }
  }
  const plainTitle = detail.heroTitle.endsWith(".")
    ? detail.heroTitle.slice(0, -1)
    : detail.heroTitle
  return {
    title: `${plainTitle} — Framework Island`,
    description: `Template: ${plainTitle}`,
  }
}

export default async function ResourceTemplateDetailPage({ params }: PageProps) {
  const { slug } = await params
  const detail = getTemplateDetail(slug)
  if (!detail) {
    notFound()
  }
  return <ResourceDetailShell detail={detail} />
}
