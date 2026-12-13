import * as React from "react"
import Image from "next/image"

import { PlatformDetailCard } from "@/components/cards/platform-detail-card"
import {
  platformCodeLayerSubtitle,
  platformCodeLayerBody,
  platformCodeLayerAgentBody,
  platformCultureLayerSubtitle,
  platformCultureLayerBody,
  platformFrameworkDetailCards,
  platformFrameworksLayerSubtitle,
} from "@/components/sections/platform/platform-page-data"
import { cn } from "@/lib/utils"

type PlatformLayerLayoutProps = {
  layerLabel: string
  title: string
  subtitle: string
  children: React.ReactNode
  className?: string
  hasTopGradient?: boolean
}

function PlatformLayerLayout({
  layerLabel,
  title,
  subtitle,
  children,
  className,
  hasTopGradient = false,
}: PlatformLayerLayoutProps) {
  return (
    <section className={cn("w-full", className)}>
      <div className="relative overflow-hidden rounded-t-md bg-surface-primary md:rounded-t-lg">
        {hasTopGradient && (
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-240"
            aria-hidden="true"
          />
        )}

        <div className="relative flex flex-col gap-40 px-20 py-48 md:flex-row md:items-center md:gap-40 md:px-60 md:py-120">
          <div className="flex flex-1 flex-col gap-24">
            <p className="text-label uppercase text-brand-primary">
              {layerLabel}
            </p>

            <div className="flex flex-col gap-12">
              <h2 className="text-h2">{title}</h2>
              <p className="text-body-md text-text-secondary">{subtitle}</p>
            </div>
          </div>

          <div className="flex flex-1 flex-col gap-32">{children}</div>
        </div>
      </div>
    </section>
  )
}

const techLogoPlaceholders = [
  { src: "/images/logos/aws.png", w: 40, h: 40 },
  { src: "/images/logos/google-cloud.png", w: 40, h: 40 },
  { src: "/images/logos/codex.png", w: 40, h: 40 },
  { src: "/images/logos/cursor.png", w: 40, h: 40 },
  { src: "/images/logos/hugging-face.png", w: 40, h: 40 },
] as const

export function PlatformCodeLayer({ className }: { className?: string }) {
  return (
    <PlatformLayerLayout
      className={className}
      hasTopGradient
      layerLabel="Technology"
      title="Shared infrastructure."
      subtitle={platformCodeLayerSubtitle}
    >
      <div className="flex flex-col gap-32">
        <p className="text-body-md text-text-secondary">
          {platformCodeLayerBody}
        </p>

        <div className="border-t border-border pt-32">
          <div className="flex flex-col gap-12">
            <p className="text-h4 text-text-primary">The agent layer.</p>
            <p className="text-body-md text-text-secondary">
              {platformCodeLayerAgentBody}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-24">
          {techLogoPlaceholders.map((logo, i) => (
            <Image
              key={`${logo.src}-${i}`}
              src={logo.src}
              alt=""
              width={logo.w}
              height={logo.h}
              className="h-28 w-40 object-contain opacity-80"
            />
          ))}
        </div>
      </div>
    </PlatformLayerLayout>
  )
}

export function PlatformFrameworksLayer({ className }: { className?: string }) {
  return (
    <PlatformLayerLayout
      className={className}
      layerLabel="Operations"
      title="Shared frameworks."
      subtitle={platformFrameworksLayerSubtitle}
    >
      <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
        {platformFrameworkDetailCards.map((card) => (
          <PlatformDetailCard key={card.title} {...card} />
        ))}
      </div>
    </PlatformLayerLayout>
  )
}

const cultureSymbols = [
  {
    type: "target-circle",
    label: "Ownership",
    desktopPosition: "md:col-start-1 md:row-start-1",
    desktopSymbolClassName: "h-10 w-10",
  },
  {
    type: "dashed-circle",
    label: "Curiosity",
    desktopPosition: "md:col-start-3 md:row-start-1",
    desktopSymbolClassName: "h-10 w-10",
  },
  {
    type: "sun",
    label: "Optimism",
    desktopPosition: "md:col-start-5 md:row-start-1",
    desktopSymbolClassName: "h-10 w-10",
  },
  {
    type: "double-circle",
    label: "Relationships",
    desktopPosition: "md:col-start-2 md:row-start-2",
    desktopSymbolClassName: "h-10 w-10",
  },
  {
    type: "interlocked-circles",
    label: "Long-term",
    desktopPosition: "md:col-start-4 md:row-start-2",
    desktopSymbolClassName: "h-9 w-14",
  },
] as const

function PlatformCultureSymbol({
  type,
  className,
}: {
  type: (typeof cultureSymbols)[number]["type"]
  className?: string
}) {
  const baseClassName = cn("text-text-secondary", className)

  if (type === "dashed-circle") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={baseClassName}
        fill="none"
      >
        <circle
          cx="12"
          cy="12"
          r="7"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="2.5 2.5"
        />
      </svg>
    )
  }

  if (type === "interlocked-circles") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 32 20"
        className={baseClassName}
        fill="none"
      >
        <circle
          cx="12"
          cy="10"
          r="6"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <circle
          cx="20"
          cy="10"
          r="6"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      </svg>
    )
  }

  if (type === "target-circle") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={baseClassName}
        fill="none"
      >
        <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="2.75" fill="currentColor" />
      </svg>
    )
  }

  if (type === "double-circle") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className={baseClassName}
        fill="none"
      >
        <circle cx="12" cy="12" r="7" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12" cy="12" r="3.25" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    )
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={baseClassName}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
    >
      <circle cx="12" cy="12" r="4.25" />
      <path d="M12 2.75v3" />
      <path d="M12 18.25v3" />
      <path d="M2.75 12h3" />
      <path d="M18.25 12h3" />
      <path d="m5.45 5.45 2.1 2.1" />
      <path d="m16.45 16.45 2.1 2.1" />
      <path d="m16.45 7.55 2.1-2.1" />
      <path d="m5.45 18.55 2.1-2.1" />
    </svg>
  )
}

export function PlatformCultureLayer({ className }: { className?: string }) {
  return (
    <PlatformLayerLayout
      className={className}
      layerLabel="Culture"
      title="Shared principles."
      subtitle={platformCultureLayerBody}
    >
      <div className="grid grid-cols-6 gap-x-8 gap-y-16 md:hidden">
        {cultureSymbols.map((item, index) => (
          <div
            key={item.label}
            className={cn(
              "col-span-2 flex min-w-0 flex-col items-center gap-6 text-center text-text-secondary md:gap-8",
              index === 3 ? "col-start-2" : undefined,
              index === 4 ? "col-start-4" : undefined
            )}
          >
            <PlatformCultureSymbol type={item.type} className="h-16 w-16" />
            <span className="text-[11px] font-medium uppercase leading-tight tracking-[0.08em]">
              {item.label}
            </span>
          </div>
        ))}
      </div>

      <div className="hidden md:grid md:grid-cols-6 md:gap-x-20 md:gap-y-28 lg:gap-x-28">
        {cultureSymbols.map((item) => (
          <div
            key={item.label}
            className={cn(
              "flex w-full max-w-[168px] flex-col items-center gap-12 justify-self-center text-center text-text-secondary md:col-span-2",
              item.desktopPosition
            )}
          >
            <div className="flex h-16 w-16 items-center justify-center">
              <PlatformCultureSymbol
                type={item.type}
                className={item.desktopSymbolClassName}
              />
            </div>
            <span className="text-body-sm font-medium uppercase leading-tight tracking-[0.08em]">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </PlatformLayerLayout>
  )
}
