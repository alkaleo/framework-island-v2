import { cn } from "@/lib/utils"

type CompanyPrinciplesProps = {
  className?: string
}

const principles = [
  { title: "Ownership", description: "Act like builders." },
  { title: "Curiosity", description: "Stay curious." },
  { title: "Optimism", description: "Focus on solutions." },
  { title: "Relationships", description: "Play long-term games." },
]

export function CompanyPrinciples({ className }: CompanyPrinciplesProps) {
  return (
    <section className={cn("w-full border-b border-border px-20 py-48 md:px-60 md:py-72 lg:py-96", className)}>
      <h2 className="mb-32 text-h2">Our principles</h2>
      <div className="grid gap-24 sm:grid-cols-2 lg:grid-cols-4">
        {principles.map(({ title, description }) => (
          <div key={title} className="border-t border-border pt-20">
            <h3 className="text-h4 text-brand-primary">{title}</h3>
            <p className="mt-8 text-body-md text-text-secondary">{description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
