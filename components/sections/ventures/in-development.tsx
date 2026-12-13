import { cn } from "@/lib/utils"

type VenturesInDevelopmentProps = {
  className?: string
}

export function VenturesInDevelopment({ className }: VenturesInDevelopmentProps) {
  return (
    <article
      className={cn(
        "border-b border-border px-20 py-48 md:px-60 md:py-120",
        className
      )}
    >
      <div className="flex max-w-880 flex-col gap-16">
        <h2 className="text-h2 text-text-primary">In Development</h2>
        <p className="text-body-md text-text-secondary md:text-body-lg">
          We are actively exploring new opportunities where AI can fundamentally
          improve how industries operate.
        </p>
        <p className="text-body-md text-text-secondary md:text-body-lg">
          Additional ventures are currently being incubated within Framework
          Island.
        </p>
      </div>
    </article>
  )
}
