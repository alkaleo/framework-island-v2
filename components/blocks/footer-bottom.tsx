import Link from "next/link"

import { cn } from "@/lib/utils"

type FooterBottomProps = {
  className?: string
}

export function FooterBottom({ className }: FooterBottomProps) {
  return (
    <div
      className={cn(
        "flex w-full flex-col gap-16 px-20 py-32 text-body-sm text-text-secondary md:flex-row md:items-center md:gap-40 md:px-60 md:py-40",
        className
      )}
    >
      <p className="md:mr-auto">© 2026 Framework Island</p>
      <Link href="/terms-of-service" className="w-fit hover:text-text-primary">
        Terms of Service
      </Link>
      <Link href="/privacy-policy" className="w-fit hover:text-text-primary">
        Privacy Policy
      </Link>
    </div>
  )
}
