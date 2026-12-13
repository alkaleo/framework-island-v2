import { cn } from "@/lib/utils"

export type OrderCardProps = {
  index: string
  title: string
  description: string
  className?: string
}

export function OrderCard({
  index,
  title,
  description,
  className,
}: OrderCardProps) {
  return (
    <article
      className={cn(
        "flex w-full flex-col items-start gap-12 md:gap-16",
        className
      )}
    >
      <span className="w-full text-body-sm font-light leading-20 tracking-[-0.14px] text-brand-primary">
        {index}
      </span>
      <div className="flex w-full flex-col items-start gap-4 md:gap-8">
        <h3 className="w-full text-h3 text-text-primary">{title}</h3>
        <p className="w-full text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary">
          {description}
        </p>
      </div>
    </article>
  )
}
