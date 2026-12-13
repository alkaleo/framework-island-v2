import { cn } from "@/lib/utils"

type PillProps = {
  children: string
  tone?: "venture" | "project"
  className?: string
}

const toneClasses: Record<NonNullable<PillProps["tone"]>, string> = {
  venture: "text-brand-primary",
  project: "text-brand-secondary",
}

export function Pill({ children, tone = "venture", className }: PillProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-surface-secondary px-12 py-4 text-label",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  )
}
