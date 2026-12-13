import { cn } from "@/lib/utils"

export type PlatformDetailCardProps = {
  number: number
  title: string
  description: string
  className?: string
}

export function PlatformDetailCard({
  number,
  title,
  description,
  className,
}: PlatformDetailCardProps) {
  return (
    <div
      className={cn(
        "flex flex-row gap-16 rounded-sm bg-surface-secondary p-16 md:flex-col md:gap-16 md:p-20",
        className
      )}
    >
      <span className="shrink-0 text-h4 text-brand-primary">{number}</span>
      <div className="flex min-w-0 flex-1 flex-col gap-8">
        <p className="text-body-md text-text-primary">{title}</p>
        <p className="text-body-sm text-text-secondary">{description}</p>
      </div>
    </div>
  )
}
