import type { PlatformDetailCardProps } from "@/components/cards/platform-detail-card"

export const platformOverviewIntro =
  "Every company we build starts with the same platform of technology, operating systems, and culture."

export const platformCodeLayerSubtitle =
  "Authentication. Billing. Infrastructure. Integrations. Analytics. Reporting."

export const platformCodeLayerBody =
  "New ventures focus on customers and differentiation — not rebuilding common systems."

export const platformCodeLayerAgentBody =
  "AI agents, workflows, and orchestration systems that increase speed, consistency, and leverage."

export const platformFrameworksLayerSubtitle =
  "Proven systems for hiring, sales, finance, product development, and execution."

export const platformCultureLayerSubtitle =
  "Ownership. Curiosity. Optimism. Relationships. Long-term thinking."

export const platformCultureLayerBody =
  "Shared expectations. Shared ways of working."

export const platformFrameworkDetailCards: Omit<
  PlatformDetailCardProps,
  "className"
>[] = [
  { number: 1, title: "How We Sprint", description: "" },
  { number: 2, title: "How We Hire", description: "" },
  { number: 3, title: "How We Close Deals", description: "" },
  { number: 4, title: "How We Make Decisions", description: "" },
  { number: 5, title: "How We Manage Money", description: "" },
  { number: 6, title: "How We Ship", description: "" },
]
