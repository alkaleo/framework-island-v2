import { VentureItemCard, type VentureItem } from "@/components/cards/venture-item-card"
import { cn } from "@/lib/utils"

type VentureListProps = {
  className?: string
}

const ventureItems: VentureItem[] = [
  {
    slug: "skywolf",
    name: "Skywolf",
    type: "VENTURE",
    title: "Legislative Intelligence",
    description:
      "Serving government affairs teams with AI-powered legislative monitoring and analysis.",
    proofPoint: "Growing 200%+ annually for three consecutive years. Built on the Framework Island platform.",
    linkLabel: "Visit Skywolf",
    linkHref: "https://skywolf.ai/",
    logoSrc: "/images/logos/skywolf-logo-color.png",
    logoAlt: "Skywolf logo",
    details: [
      { label: "Founded", value: "2023" },
      { label: "Type", value: "SaaS" },
      { label: "Stage", value: "Scaling" },
    ],
  },
  {
    slug: "tradejoy",
    name: "TradeJoy",
    type: "VENTURE",
    title: "Operating System for Trade Associations",
    description:
      "Automating revenue, communications, operations, and member engagement.",
    proofPoint: "Currently in beta. Built on the same Framework Island platform powering Skywolf.",
    linkLabel: "Visit TradeJoy",
    linkHref: "https://tradejoy.ai/",
    logoSrc: "/images/logos/tradejoy-full-logo.png",
    logoAlt: "TradeJoy logo",
    details: [
      { label: "Founded", value: "2025" },
      { label: "Type", value: "SaaS" },
      { label: "Stage", value: "Beta" },
    ],
  },
]

export function VentureList({ className }: VentureListProps) {
  return (
    <section className={cn("w-full", className)}>
      {ventureItems.map((item) => (
        <VentureItemCard
          key={item.name}
          item={item}
          variant="text-right"
        />
      ))}
    </section>
  )
}
