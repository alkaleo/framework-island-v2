import { cn } from "@/lib/utils"

type ShareLink = {
  label: string
  href: string
  ariaLabel: string
}

const defaultShareLinks: ShareLink[] = [
  {
    label: "linkedin",
    href: "#share-linkedin",
    ariaLabel: "Share this page on LinkedIn",
  },
  {
    label: "facebook",
    href: "#share-facebook",
    ariaLabel: "Share this page on Facebook",
  },
  {
    label: "X",
    href: "#share-x",
    ariaLabel: "Share this page on X",
  },
]

type ShareLinksProps = {
  className?: string
  links?: ShareLink[]
}

export function ShareLinks({ className, links = defaultShareLinks }: ShareLinksProps) {
  return (
    <div
      className={cn(
        "flex w-full max-w-720 flex-col gap-16 sm:flex-row sm:items-center sm:gap-24",
        className
      )}
    >
      <p className="shrink-0 text-body-md text-text-secondary">Share on</p>
      <ul className="flex flex-wrap items-center gap-16">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              aria-label={link.ariaLabel}
              className="text-body-md text-text-primary transition-colors hover:text-brand-primary"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
