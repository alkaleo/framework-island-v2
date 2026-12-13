"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type HeroProps = {
  className?: string
}

export function Hero({ className }: HeroProps) {
  return (
    <section className={cn("w-full", className)}>
      <div className="hero-container relative overflow-hidden rounded-md bg-surface-secondary md:rounded-lg">
        {/* BACKGROUND IMAGE - MOBILE */}
        <div
          aria-hidden="true"
          className="hero-city pointer-events-none absolute inset-x-0 bottom-20 h-200 overflow-hidden md:hidden"
        >
          <Image
            src="/images/hero/hero-city-3x.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />
        </div>

        {/* BACKGROUND IMAGE - DESKTOP */}
        <div
          aria-hidden="true"
          className="hero-city pointer-events-none absolute inset-x-0 bottom-20 hidden justify-center md:flex"
        >
          <div className="w-full max-w-1300">
            <Image
              src="/images/hero/hero-city-3x.webp"
              alt=""
              width={3900}
              height={900}
              className="w-full object-contain object-bottom"
              priority
            />
          </div>
        </div>

        {/* AIRCRAFTS - temporarily hidden, keep for future use */}
        <div className="pointer-events-none absolute inset-0 z-0 hidden">
          <div className="aircraft-float-one absolute left-[20px] top-[20px] h-48 w-64 md:left-280 md:top-120 md:h-80 md:w-120">
            <Image
              src="/images/aircrafts/01.webp"
              alt=""
              fill
              className="object-contain"
              sizes="(min-width: 768px) 120px, 48px"
            />
          </div>

          <div className="aircraft-float-two absolute right-[20px] top-[20px] h-48 w-64 md:right-280 md:top-120 md:h-80 md:w-120">
            <Image
              src="/images/aircrafts/02.webp"
              alt=""
              fill
              className="object-contain"
              sizes="(min-width: 768px) 120px, 48px"
            />
          </div>

          <div className="aircraft-float-three absolute bottom-260 left-420 hidden h-64 w-96 md:block">
            <Image
             src="/images/aircrafts/03.webp"
              alt=""
              fill
              className="object-contain"
              sizes="120px"
            />
          </div>

          <div className="aircraft-float-four absolute bottom-260 right-420 hidden h-64 w-96 md:block">
            <Image
              src="/images/aircrafts/04.webp"
              alt=""
              fill
              className="object-contain"
              sizes="120px"
            />
          </div>
        </div>

        {/* CONTENT */}
        <div className="relative z-10 flex flex-col items-center px-20 pb-200 pt-64 text-center md:px-40 md:pb-320 md:pt-200">
          <h1 className="hero-heading text-display">
            <span className="text-brand-secondary">Building</span> companies on a
            <br />
            shared infrastructure.
          </h1>

          <p className="hero-subtitle mt-20 text-body-lg text-text-secondary md:px-160 lg:px-200">
            Framework Island creates and scales ventures using a common
            foundation of technology, frameworks, and culture.
          </p>

          <div className="hero-buttons mt-32 flex w-full flex-row justify-center gap-4 md:gap-12">
            <Button
              size="large"
              variant="fill"
              className="whitespace-nowrap"
              href="/solutions"
              ctaName="get_started"
              ctaLocation="homepage_hero"
            >
              Explore Solutions
            </Button>

            <Button
              size="large"
              variant="stroke"
              className="whitespace-nowrap"
              href="/company/studio"
              ctaName="ventures"
              ctaLocation="homepage_hero"
            >
              Explore the Studio
            </Button>
          </div>
        </div>
      </div>

      {/* HERO ENTRANCE + AIRCRAFT ANIMATIONS */}
      <style jsx>{`
        /* ── Entrance keyframes ─────────────────────────────────────── */

        @keyframes heroContainerReveal {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes heroFadeRise {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        @keyframes heroCityReveal {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Individual CSS translate property — composes with transform (float) */
        @keyframes aircraftEnterLeft {
          from { opacity: 0; translate: -20px 0; }
          to   { opacity: 1; translate: 0px 0; }
        }

        @keyframes aircraftEnterRight {
          from { opacity: 0; translate: 20px 0; }
          to   { opacity: 1; translate: 0px 0; }
        }

        /* ── Float keyframes (unchanged) ────────────────────────────── */

        @keyframes floatOne {
          0%,100% { transform: translate3d(0,0,0); }
          50% { transform: translate3d(4px,6px,0); }
        }

        @keyframes floatTwo {
          0%,100% { transform: translate3d(0,0,0); }
          50% { transform: translate3d(-4px,5px,0); }
        }

        @keyframes floatThree {
          0%,100% { transform: translate3d(0,0,0); }
          50% { transform: translate3d(5px,-4px,0); }
        }

        @keyframes floatFour {
          0%,100% { transform: translate3d(0,0,0); }
          50% { transform: translate3d(-5px,-3px,0); }
        }

        /* ── Hero container ─────────────────────────────────────────── */

        .hero-container {
          animation: heroContainerReveal 0.6s ease-out both;
        }

        /* ── City background ────────────────────────────────────────── */

        .hero-city {
          animation: heroCityReveal 0.8s ease-out both;
        }

        /* ── Text entrance (staggered) ──────────────────────────────── */

        .hero-heading {
          animation: heroFadeRise 0.5s ease-out 0.35s both;
        }

        .hero-subtitle {
          animation: heroFadeRise 0.5s ease-out 0.45s both;
        }

        .hero-buttons {
          animation: heroFadeRise 0.45s ease-out 0.55s both;
        }

        /* ── Aircraft: entrance then float ──────────────────────────── */
        /* translate (individual transform property) composes with       */
        /* transform (float) so both can animate without conflict.       */

        .aircraft-float-one {
          animation:
            aircraftEnterLeft 0.6s ease-out 0.12s both,
            floatOne 8s ease-in-out 0.72s infinite;
        }

        .aircraft-float-two {
          animation:
            aircraftEnterRight 0.6s ease-out 0.2s both,
            floatTwo 9s ease-in-out 0.8s infinite;
        }

        .aircraft-float-three {
          animation:
            aircraftEnterLeft 0.6s ease-out 0.16s both,
            floatThree 10s ease-in-out 0.76s infinite;
        }

        .aircraft-float-four {
          animation:
            aircraftEnterRight 0.6s ease-out 0.24s both,
            floatFour 11s ease-in-out 0.84s infinite;
        }

        /* ── Mobile float overrides (unchanged) ─────────────────────── */

        @media (max-width: 767px) {
          @keyframes floatOne {
            0%,100% { transform: translate3d(0,0,0) rotate(0deg); }
            50% { transform: translate3d(8px,10px,0) rotate(2deg); }
          }

          @keyframes floatTwo {
            0%,100% { transform: translate3d(0,0,0) rotate(0deg); }
            50% { transform: translate3d(-8px,9px,0) rotate(-2deg); }
          }
        }

        /* ── Reduced motion ─────────────────────────────────────────── */

        @media (prefers-reduced-motion: reduce) {
          .hero-container,
          .hero-city,
          .hero-heading,
          .hero-subtitle,
          .hero-buttons {
            animation: none;
          }

          .aircraft-float-one,
          .aircraft-float-two,
          .aircraft-float-three,
          .aircraft-float-four {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}