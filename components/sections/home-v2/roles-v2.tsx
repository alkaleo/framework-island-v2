"use client"

import { useEffect, useRef, useState } from "react"

import { PlatformInfoCard } from "@/components/cards/platform-info-card"
import { cn } from "@/lib/utils"

type RoleDescription = {
  title: "Founders" | "Operators" | "Investors"
  variant: "description"
  description: string
  imageSrc: string
}

const roles: RoleDescription[] = [
  {
    title: "Founders",
    variant: "description",
    description:
      "Build alongside an experienced team with proven systems and infrastructure",
    imageSrc: "/images/illustrations/founders.webp",
  },
  {
    title: "Operators",
    variant: "description",
    description:
      "Modernize operations with AI-native workflows, automation, and custom software",
    imageSrc: "/images/illustrations/operators.webp",
  },
  {
    title: "Investors",
    variant: "description",
    description:
      "Support the development of ambitious companies built for the future",
    imageSrc: "/images/illustrations/investors.webp",
  },
]

type RolesV2Props = {
  className?: string
}

function RolesNetwork({ revealed }: { revealed: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1000 120"
      className="pointer-events-none absolute left-0 right-0 top-32 hidden h-120 w-full xl:block"
      preserveAspectRatio="none"
    >
      <line
        x1="165"
        y1="60"
        x2="500"
        y2="20"
        stroke="currentColor"
        strokeWidth="1"
        className={cn(
          "text-brand-primary transition-all duration-1000",
          revealed ? "opacity-30" : "opacity-0"
        )}
        strokeDasharray="4 6"
        style={{
          strokeDashoffset: revealed ? 0 : 120,
          transitionDelay: "200ms",
        }}
      />
      <line
        x1="500"
        y1="20"
        x2="835"
        y2="60"
        stroke="currentColor"
        strokeWidth="1"
        className={cn(
          "text-brand-primary transition-all duration-1000",
          revealed ? "opacity-30" : "opacity-0"
        )}
        strokeDasharray="4 6"
        style={{
          strokeDashoffset: revealed ? 0 : 120,
          transitionDelay: "350ms",
        }}
      />
      <line
        x1="165"
        y1="60"
        x2="835"
        y2="60"
        stroke="currentColor"
        strokeWidth="1"
        className={cn(
          "text-brand-primary transition-all duration-1000",
          revealed ? "opacity-20" : "opacity-0"
        )}
        strokeDasharray="4 6"
        style={{
          strokeDashoffset: revealed ? 0 : 200,
          transitionDelay: "500ms",
        }}
      />
      <circle
        cx="500"
        cy="20"
        r="5"
        className={cn(
          "fill-brand-secondary transition-all duration-700",
          revealed ? "opacity-90" : "opacity-0"
        )}
        style={{ transitionDelay: "150ms" }}
      />
      <circle
        cx="500"
        cy="20"
        r="12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        className={cn(
          "text-brand-secondary transition-all duration-1000",
          revealed ? "opacity-25" : "opacity-0"
        )}
        style={{ transitionDelay: "250ms" }}
      />
    </svg>
  )
}

export function RolesV2({ className }: RolesV2Props) {
  const sectionRef = useRef<HTMLElement>(null)
  const [revealed, setRevealed] = useState(false)
  const [activeRole, setActiveRole] = useState<number | null>(null)

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className={cn("w-full", className)}>
      <div className="flex flex-col gap-32 rounded-md bg-surface-secondary px-20 py-48 md:gap-40 md:rounded-lg md:p-60">
        <div
          className={cn(
            "flex flex-col gap-20 transition-all duration-700 md:gap-24",
            revealed ? "translate-y-0 opacity-100" : "translate-y-16 opacity-0"
          )}
        >
          <p className="text-body-md text-brand-primary">Who We Work With</p>

          <div className="flex flex-col gap-8">
            <h2 className="text-h2">Built for builders</h2>
            <p className="text-body-lg text-text-secondary">
              Whether you&apos;re launching something new, modernizing an existing
              organization, or looking to back the next generation of companies,
              we&apos;d love to connect
            </p>
          </div>
        </div>

        <div className="relative">
          <RolesNetwork revealed={revealed} />

          <div className="flex flex-wrap gap-24 md:gap-32">
            {roles.map((role, index) => (
              <div
                key={role.title}
                className={cn(
                  "w-full transition-all duration-700 md:basis-[calc(50%-16px)] xl:basis-[calc(33.333%-22px)]",
                  revealed ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"
                )}
                style={{ transitionDelay: revealed ? `${150 + index * 120}ms` : "0ms" }}
                onMouseEnter={() => setActiveRole(index)}
                onMouseLeave={() => setActiveRole(null)}
                onFocus={() => setActiveRole(index)}
                onBlur={() => setActiveRole(null)}
              >
                <PlatformInfoCard
                  className={cn(
                    "group rounded-md p-20 transition-all duration-300 md:p-24",
                    activeRole === index
                      ? "-translate-y-4 bg-surface-primary shadow-md ring-1 ring-brand-primary/20"
                      : "hover:-translate-y-2 hover:bg-surface-primary/60"
                  )}
                  variant={role.variant}
                  title={role.title}
                  description={role.description}
                  imageSrc={role.imageSrc}
                  imageAlt=""
                  imageClassName={cn(
                    "transition-transform duration-500",
                    activeRole === index ? "scale-110" : "group-hover:scale-105"
                  )}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
