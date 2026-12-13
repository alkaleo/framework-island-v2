import { OrderCard } from "@/components/cards/order-card"
import { cn } from "@/lib/utils"

const APPROACH_ITEMS = [
  {
    index: "1 - UNDERSTAND",
    title: "Start With the Operation",
    description:
      "We learn how your business actually works — how information moves, where work gets stuck, and what your team needs to do better.",
  },
  {
    index: "2 - BUILD",
    title: "Connect the Right Systems",
    description:
      "We select the infrastructure, frameworks, and components that fit your needs, then customize and build what's missing.",
  },
  {
    index: "3 - DEPLOY",
    title: "Get It Into the Real World",
    description:
      "From implementation to launch and ongoing support, we ensure your system performs reliably in your day-to-day operations.",
  },
] as const

export type ApproachProps = {
  className?: string
}

export function Approach({ className }: ApproachProps) {
  return (
    <section className={cn("w-full min-w-0 max-w-full", className)}>
      <div className="flex w-full min-w-0 flex-col gap-32 rounded-md bg-surface-secondary px-20 py-48 md:gap-40 md:rounded-lg md:px-60 md:py-80">
        <h2 className="text-h2 text-text-primary">Our Approach</h2>

        <div className="flex flex-col gap-28 md:flex-row md:items-start md:gap-40">
          {APPROACH_ITEMS.map((item) => (
            <OrderCard
              key={item.index}
              index={item.index}
              title={item.title}
              description={item.description}
              className="min-w-0 flex-1"
            />
          ))}
        </div>
      </div>
    </section>
  )
}
