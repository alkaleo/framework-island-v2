import Image from "next/image"
import Link from "next/link"

import { LinkedInIcon } from "@/components/icons/linkedin"
import { cn } from "@/lib/utils"

type TeamCardProps = {
  name: string
  role: string
  imageSrc?: string
  imageAlt?: string
  linkedinHref?: string
  className?: string
}

export function TeamCard({
  name,
  role,
  imageSrc = "/images/team-adi.png",
  imageAlt = name,
  linkedinHref,
  className,
}: TeamCardProps) {
  return (
    <article
      className={cn(
        "flex min-w-0 items-start gap-16 md:flex-col md:gap-16",
        className
      )}
    >
      <div className="relative h-80 w-80 shrink-0 overflow-hidden rounded-xs md:h-100 md:w-100 md:rounded-sm">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(min-width: 768px) 100px, 80px"
          className="object-cover"
        />
      </div>

      <div className="flex min-w-0 flex-col gap-8 pt-2 md:pt-0">
        <div className="flex min-w-0 flex-col gap-2">
          <p className="text-label uppercase text-text-secondary">{role}</p>
          <h4 className="text-h4 text-brand-primary">{name}</h4>
        </div>

        {linkedinHref ? (
          <Link
            href={linkedinHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${name} on LinkedIn`}
            className="flex h-20 w-20 items-center justify-center text-text-secondary transition-colors hover:text-brand-primary [&_svg]:h-20 [&_svg]:w-20"
          >
            <LinkedInIcon />
          </Link>
        ) : (
          <span
            className="flex h-20 w-20 items-center justify-center text-text-secondary [&_svg]:h-20 [&_svg]:w-20"
            aria-hidden="true"
          >
            <LinkedInIcon />
          </span>
        )}
      </div>
    </article>
  )
}