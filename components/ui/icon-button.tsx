import * as React from "react"
import { cn } from "@/lib/utils"

type IconButtonProps = {
  icon: React.ReactNode
  tone?: "default" | "active"
  disabled?: boolean
  className?: string
} & React.ButtonHTMLAttributes<HTMLButtonElement>

export function IconButton({
  icon,
  tone = "default",
  disabled = false,
  className,
  ...props
}: IconButtonProps) {
  const base =
    "inline-flex items-center justify-center h-40 w-40 rounded-full border transition-colors duration-200 ease-out cursor-pointer disabled:pointer-events-none"

  const tones = {
    default:
      "border-border text-text-secondary hover:border-text-primary hover:text-text-primary",
    active:
      "border-text-primary text-text-primary hover:border-text-primary hover:text-text-primary",
  }

  const disabledStyles =
    "disabled:border-border disabled:text-border"

  return (
    <button
      className={cn(
        base,
        tones[tone],
        disabledStyles,
        className
      )}
      disabled={disabled}
      {...props}
    >
      <span className="flex items-center justify-center h-20 w-20">
        {icon}
      </span>
    </button>
  )
}