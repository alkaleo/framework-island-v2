"use client"

import * as React from "react"
import Image from "next/image"
import { ArrowDown } from "lucide-react"

import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/breadcrumb"
import { RotatingHero } from "@/components/blocks/rotating-hero"
import { Button } from "@/components/ui/button"
import { Link } from "@/components/ui/link"
import { cn } from "@/lib/utils"

type InnerPageHeroBaseProps = {
  title: string
  eyebrow?: string
  className?: string
}

type InnerPageHeroWithImageProps = InnerPageHeroBaseProps & {
  imageSrc: string
  imageAlt: string
}

type InnerPageHeroInnerProps = InnerPageHeroWithImageProps & {
  variant?: "inner"
  description?: string
  hideDescriptionOnMobile?: boolean
}

type InnerPageHeroArticleProps = InnerPageHeroWithImageProps & {
  variant: "article"
  breadcrumb: BreadcrumbItem[]
  description?: string
  actionLabel?: string
  actionHref?: string
  meta?: React.ReactNode
}

type InnerPageHeroLegalProps = InnerPageHeroBaseProps & {
  variant: "legal"
  description?: string
  breadcrumb?: BreadcrumbItem[]
}

type InnerPageHeroGroundworkProps = InnerPageHeroBaseProps & {
  variant: "groundwork"
  description: string
  actionLabel?: string
  actionHref?: string
  imageAlt?: string
}

export type InnerPageHeroProps =
  | InnerPageHeroInnerProps
  | InnerPageHeroArticleProps
  | InnerPageHeroLegalProps
  | InnerPageHeroGroundworkProps

const GROUNDWORK_IMAGE_SRC = "/images/hero/hero-groundwork.webp"

export function InnerPageHero(props: InnerPageHeroProps) {
  const { className } = props

  if (props.variant === "article") {
    return <ArticleHero {...props} className={className} />
  }

  if (props.variant === "legal") {
    return <LegalHero {...props} className={className} />
  }

  if (props.variant === "groundwork") {
    return <GroundworkHero {...props} className={className} />
  }

  return <InnerHero {...props} className={className} />
}

/* =========================
   INNER HERO
========================= */

function InnerHero({
  title,
  description,
  hideDescriptionOnMobile = false,
  imageSrc,
  imageAlt,
  eyebrow,
  className,
}: InnerPageHeroInnerProps & { className?: string }) {
  return (
    <section className={cn("w-full min-w-0 max-w-full", className)}>
      <div className="iph-container relative min-w-0 max-w-full overflow-hidden rounded-md bg-surface-secondary px-20 pb-[6rem] pt-32 md:min-h-0 md:rounded-lg md:px-60 md:pb-60 md:pt-120">
        <div className="relative z-10 flex max-w-640 flex-col gap-12 pr-64 md:max-w-[50%] md:gap-20 md:pr-0">
          {eyebrow ? (
            <p className="iph-heading text-body-md text-brand-primary">{eyebrow}</p>
          ) : null}

          <HeroTitle title={title} className="iph-heading text-h1" />

          {description ? (
            <p
              className={cn(
                "iph-description font-light text-body-lg text-text-secondary",
                hideDescriptionOnMobile ? "hidden md:block" : undefined
              )}
            >
              {description}
            </p>
          ) : null}
        </div>

        <RotatingHero
          imageSrc={imageSrc}
          imageAlt={imageAlt}
          className="iph-illustration pointer-events-none absolute -bottom-[4.5rem] right-[-0.5rem] h-160 w-160 md:right-40 md:top-40 md:h-560 md:w-560"
        />
      </div>

      <style jsx>{`
        /* ── Entrance keyframes ─────────────────────────────────────── */

        @keyframes iphContainerReveal {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes iphFadeRise {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Uses individual CSS translate — composes with spin-slow transform */
        @keyframes iphIllustrationReveal {
          from { opacity: 0; translate: 0 64px; }
          to   { opacity: 1; translate: 0 0; }
        }

        /* ── InnerHero classes ──────────────────────────────────────── */

        .iph-container {
          animation: iphContainerReveal 0.6s ease-out both;
        }

        .iph-heading {
          animation: iphFadeRise 0.5s ease-out 0.2s both;
        }

        .iph-description {
          animation: iphFadeRise 0.5s ease-out 0.3s both;
        }

        /* translate individual property composes with spin-slow transform */
        .iph-illustration {
          animation: iphIllustrationReveal 0.8s ease-out 0.15s both;
        }

        /* ── Reduced motion ─────────────────────────────────────────── */

        @media (prefers-reduced-motion: reduce) {
          .iph-container,
          .iph-heading,
          .iph-description,
          .iph-illustration {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}

/* =========================
   GROUNDWORK HERO
========================= */

function GroundworkHero({
  title,
  description,
  imageAlt = "",
  className,
}: InnerPageHeroGroundworkProps & { className?: string }) {
  return (
    <section className={cn("w-full min-w-0 max-w-full", className)}>
      <div className="gph-container relative min-w-0 max-w-full overflow-hidden rounded-md bg-text-primary px-20 py-48 md:flex md:items-end md:gap-80 md:rounded-lg md:p-60">
        <div className="relative z-10 flex w-full flex-col gap-32 pb-24 md:min-h-0 md:flex-1 md:gap-40 md:pb-0">
          <div className="flex flex-col gap-12 md:gap-20">
            <h1 className="gph-heading text-h1 text-surface-primary">
              {title.split("\n").map((line, index) => (
                <React.Fragment key={line}>
                  {index > 0 ? <br /> : null}
                  {line}
                </React.Fragment>
              ))}
            </h1>

            <p className="gph-description font-light text-body-lg tracking-[-0.18px] text-border">
              {description}
            </p>

            <Button
              href="/contact"
              size="large"
              variant="strokeAccent"
              aria-label="Book a discovery call"
              className="gph-cta relative z-10 self-start mt-20"
              ctaName="book_call"
              ctaLocation="groundwork_hero"
            >
              Book a Discovery Call
            </Button>
          </div>
        </div>

        <div className="gph-image pointer-events-none relative mx-auto mt-32 h-240 w-240 shrink-0 md:mx-0 md:mt-0 md:h-420 md:w-420">
          <Image
            src={GROUNDWORK_IMAGE_SRC}
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 768px) 420px, 240px"
            className="object-contain object-center"
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes gphContainerReveal {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gphFadeRise {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes gphImageReveal {
          from {
            opacity: 0;
            translate: 0 64px;
          }
          to {
            opacity: 1;
            translate: 0 0;
          }
        }

        .gph-container {
          animation: gphContainerReveal 0.6s ease-out both;
        }

        .gph-heading {
          animation: gphFadeRise 0.5s ease-out 0.2s both;
        }

        .gph-description {
          animation: gphFadeRise 0.5s ease-out 0.3s both;
        }

        .gph-cta {
          animation: gphFadeRise 0.5s ease-out 0.4s both;
        }

        .gph-image {
          animation: gphImageReveal 0.8s ease-out 0.15s both;
        }

        @media (prefers-reduced-motion: reduce) {
          .gph-container,
          .gph-heading,
          .gph-description,
          .gph-cta,
          .gph-image {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}

/* =========================
   LEGAL HERO
========================= */

function LegalHero({
  title,
  description,
  breadcrumb,
  eyebrow,
  className,
}: InnerPageHeroLegalProps & { className?: string }) {
  return (
    <section className={cn("w-full min-w-0 max-w-full", className)}>
      <div className="lph-container flex min-w-0 max-w-full flex-col overflow-hidden rounded-md bg-surface-secondary px-20 pb-20 pt-40 md:justify-end md:rounded-lg md:px-60 md:pb-60 md:pt-120">
        {breadcrumb ? (
          <div className="lph-breadcrumb mb-20 min-w-0 max-w-full overflow-hidden md:mb-32">
            <Breadcrumb items={breadcrumb} />
          </div>
        ) : null}

        <div className="flex min-w-0 max-w-full flex-col gap-12 md:gap-20">
          {eyebrow ? (
            <p className="lph-heading text-body-md text-brand-primary">{eyebrow}</p>
          ) : null}

          <HeroTitle title={title} className="lph-heading text-h1" />

          {description ? (
            <p className="lph-description font-light text-body-lg text-text-secondary">
              {description}
            </p>
          ) : null}
        </div>
      </div>

      <style jsx>{`
        @keyframes lphContainerReveal {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes lphFadeRise {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes lphBreadcrumbReveal {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .lph-container {
          animation: lphContainerReveal 0.6s ease-out both;
        }

        .lph-breadcrumb {
          animation: lphBreadcrumbReveal 0.4s ease-out 0.15s both;
        }

        .lph-heading {
          animation: lphFadeRise 0.5s ease-out 0.2s both;
        }

        .lph-description {
          animation: lphFadeRise 0.5s ease-out 0.3s both;
        }

        @media (prefers-reduced-motion: reduce) {
          .lph-container,
          .lph-breadcrumb,
          .lph-heading,
          .lph-description {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}

/* =========================
   ARTICLE HERO
========================= */

function ArticleHero({
  title,
  imageSrc,
  imageAlt,
  breadcrumb,
  description,
  actionLabel,
  actionHref,
  meta,
  eyebrow,
  className,
}: InnerPageHeroArticleProps & { className?: string }) {
  return (
    <section className={cn("w-full min-w-0 max-w-full", className)}>
      <div className="aph-container grid min-w-0 max-w-full gap-20 overflow-hidden rounded-md bg-surface-secondary p-20 md:grid-cols-[minmax(0,1fr)_var(--spacing-480)] md:gap-32 md:rounded-lg md:p-60">
        {/* LEFT COLUMN */}
        <div className="flex min-w-0 max-w-full flex-col gap-32 md:col-start-1 md:row-span-2 md:row-start-1 md:h-full md:justify-between md:gap-40">
          {/* Breadcrumb */}
          <div className="aph-breadcrumb min-w-0 max-w-full overflow-hidden">
            <Breadcrumb items={breadcrumb} />
          </div>

          {/* Content */}
          <div className="flex min-w-0 max-w-full flex-col gap-12 md:gap-20">
            {eyebrow ? (
              <p className="aph-heading text-body-md text-brand-primary">{eyebrow}</p>
            ) : null}

            <HeroTitle title={title} className="aph-heading text-h2" />

            {description ? (
              <p className="aph-description max-w-full break-words font-light text-body-lg text-text-secondary">
                {description}
              </p>
            ) : null}

            {actionLabel ? (
              <Link
                href={actionHref ?? "#"}
                iconRight={<ArrowDown className="h-20 w-20" />}
                className="aph-description"
              >
                {actionLabel}
              </Link>
            ) : null}

            {meta ? (
              <div className="aph-description max-w-full break-words font-light text-body-md text-text-secondary">
                {meta}
              </div>
            ) : null}
          </div>
        </div>

        {/* Image */}
        <div className="aph-image relative h-200 min-w-0 max-w-full overflow-hidden rounded-sm bg-surface-primary md:col-start-2 md:row-span-2 md:row-start-1 md:h-280">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            priority
            sizes="(min-width: 768px) 480px, calc(100vw - 40px)"
            className="object-cover"
          />
        </div>
      </div>

      <style jsx>{`
        /* ── Entrance keyframes ─────────────────────────────────────── */

        @keyframes aphContainerReveal {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes aphFadeRise {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes aphBreadcrumbReveal {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes aphImageReveal {
          from { opacity: 0; transform: translateY(64px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── ArticleHero classes ────────────────────────────────────── */

        .aph-container {
          animation: aphContainerReveal 0.6s ease-out both;
        }

        .aph-breadcrumb {
          animation: aphBreadcrumbReveal 0.4s ease-out 0.15s both;
        }

        .aph-heading {
          animation: aphFadeRise 0.5s ease-out 0.25s both;
        }

        .aph-description {
          animation: aphFadeRise 0.5s ease-out 0.35s both;
        }

        .aph-image {
          animation: aphImageReveal 0.85s ease-out 0.2s both;
        }

        /* ── Reduced motion ─────────────────────────────────────────── */

        @media (prefers-reduced-motion: reduce) {
          .aph-container,
          .aph-breadcrumb,
          .aph-heading,
          .aph-description,
          .aph-image {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}

/* =========================
   TITLE WITH COLORED DOT
========================= */

function HeroTitle({
  title,
  className,
}: {
  title: string
  className?: string
}) {
  const hasTrailingDot = title.endsWith(".")
  const cleanTitle = hasTrailingDot ? title.slice(0, -1) : title

  return (
    <h1
      className={cn(
        "min-w-0 max-w-full break-words [overflow-wrap:anywhere]",
        className
      )}
    >
      {cleanTitle}
      {hasTrailingDot ? (
        <span className="text-brand-secondary">.</span>
      ) : null}
    </h1>
  )
}