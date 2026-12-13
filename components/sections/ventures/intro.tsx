import { cn } from "@/lib/utils"

type VenturesIntroProps = {
  className?: string
}

export function VenturesIntro({ className }: VenturesIntroProps) {
  return (
    <section className={cn("w-full px-20 py-48 md:px-60 md:py-120", className)}>
      <div className="flex flex-col gap-16">
        <p className="text-body-md text-brand-primary">Two problems. Many companies.</p>
        <h3 className="max-w-880 text-h3 text-text-primary md:text-h3">
          Knowledge management and community engagement - the two stubborn
          problems that show up everywhere humans try to organize themselves.
          Every Framework Island venture lives at that intersection. Different
          industries. Same substrate.
        </h3>
      </div>
    </section>
  )
}
