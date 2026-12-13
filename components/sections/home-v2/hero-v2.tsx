"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { HeroSkyNetwork } from "@/components/sections/home-v2/hero-sky-network"
import { MagneticButtonWrap } from "@/components/sections/home-v2/magnetic-button-wrap"
import { cn } from "@/lib/utils"

type HeroV2Props = {
  className?: string
}

export function HeroV2({ className }: HeroV2Props) {
  const heroRef = useRef<HTMLDivElement>(null)
  const [parallax, setParallax] = useState({ x: 0, y: 0 })
  const [motionEnabled, setMotionEnabled] = useState(false)

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setMotionEnabled(!media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [])

  useEffect(() => {
    const node = heroRef.current
    if (!node || !motionEnabled) return

    const handlePointerMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect()
      const x = (event.clientX - rect.left) / rect.width - 0.5
      const y = (event.clientY - rect.top) / rect.height - 0.5
      setParallax({ x: x * 10, y: y * 5 })
    }

    const handlePointerLeave = () => setParallax({ x: 0, y: 0 })

    node.addEventListener("pointermove", handlePointerMove, { passive: true })
    node.addEventListener("pointerleave", handlePointerLeave)
    return () => {
      node.removeEventListener("pointermove", handlePointerMove)
      node.removeEventListener("pointerleave", handlePointerLeave)
    }
  }, [motionEnabled])

  return (
    <section className={cn("w-full", className)}>
      <div
        ref={heroRef}
        className="hero-container relative overflow-hidden rounded-md bg-surface-secondary md:rounded-lg"
      >
        {motionEnabled ? <HeroSkyNetwork heroRef={heroRef} /> : null}

        <div
          aria-hidden="true"
          className="hero-city pointer-events-none absolute inset-x-0 bottom-20 z-[2] h-200 overflow-hidden md:hidden"
          style={
            motionEnabled
              ? {
                  transform: `translate3d(${parallax.x}px, ${parallax.y * 0.45}px, 0)`,
                }
              : undefined
          }
        >
          <Image
            src="/images/hero/hero-city.webp"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-bottom"
          />
        </div>

        <div
          aria-hidden="true"
          className="hero-city pointer-events-none absolute inset-x-0 bottom-20 z-[2] hidden justify-center md:flex"
          style={
            motionEnabled
              ? {
                  transform: `translate3d(${parallax.x}px, ${parallax.y * 0.45}px, 0)`,
                }
              : undefined
          }
        >
          <div className="w-full max-w-1300">
            <Image
              src="/images/hero/hero-city.webp"
              alt=""
              width={1600}
              height={400}
              className="w-full object-contain object-bottom"
              priority
            />
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 z-[3] hidden md:block">
          <div className="aircraft-float-one absolute left-280 top-100 h-72 w-100 opacity-90">
            <Image
              src="/images/aicrafts/01.webp"
              alt=""
              fill
              className="object-contain"
              sizes="100px"
            />
          </div>

          <div className="aircraft-float-two absolute right-280 top-100 h-72 w-100 opacity-90">
            <Image
              src="/images/aicrafts/02.webp"
              alt=""
              fill
              className="object-contain"
              sizes="100px"
            />
          </div>

          <div className="aircraft-float-three absolute bottom-300 left-[38%] h-56 w-80 opacity-80">
            <Image
              src="/images/aicrafts/03.webp"
              alt=""
              fill
              className="object-contain"
              sizes="80px"
            />
          </div>

          <div className="aircraft-float-four absolute bottom-320 right-[38%] h-56 w-80 opacity-80">
            <Image
              src="/images/aicrafts/04.webp"
              alt=""
              fill
              className="object-contain"
              sizes="80px"
            />
          </div>
        </div>

        <div className="relative z-10 flex flex-col items-center px-20 pb-200 pt-64 text-center md:px-40 md:pb-320 md:pt-200">
          <h1 className="hero-heading text-display">
            We Build AI-Native Companies
          </h1>

          <p className="hero-subtitle mt-20 text-body-lg text-text-secondary md:px-160 lg:px-200">
            Framework Island is a venture studio creating businesses designed
            for a world where humans and AI work together
          </p>

          <div className="hero-buttons mt-32 flex w-full flex-row justify-center gap-4 md:gap-12">
            <MagneticButtonWrap className="max-w-200 flex-1">
              <Button
                size="large"
                variant="fill"
                className="w-full"
                href="/contact"
              >
                Work With Us
              </Button>
            </MagneticButtonWrap>

            <MagneticButtonWrap className="max-w-200 flex-1">
              <Button
                size="large"
                variant="stroke"
                className="w-full"
                href="/ventures"
              >
                Explore Companies
              </Button>
            </MagneticButtonWrap>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes heroContainerReveal {
          from {
            opacity: 0;
            transform: translateY(24px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroFadeRise {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes heroCityReveal {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes aircraftEnterLeft {
          from {
            opacity: 0;
            translate: -16px 0;
          }
          to {
            opacity: 1;
            translate: 0px 0;
          }
        }

        @keyframes aircraftEnterRight {
          from {
            opacity: 0;
            translate: 16px 0;
          }
          to {
            opacity: 1;
            translate: 0px 0;
          }
        }

        @keyframes floatOne {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(5px, 7px, 0);
          }
        }

        @keyframes floatTwo {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(-5px, 6px, 0);
          }
        }

        @keyframes floatThree {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(4px, -5px, 0);
          }
        }

        @keyframes floatFour {
          0%,
          100% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(-4px, -4px, 0);
          }
        }

        .hero-container {
          animation: heroContainerReveal 0.6s ease-out both;
        }

        .hero-city {
          animation: heroCityReveal 0.8s ease-out both;
          transition: transform 0.35s ease-out;
        }

        .hero-heading {
          animation: heroFadeRise 0.5s ease-out 0.35s both;
        }

        .hero-subtitle {
          animation: heroFadeRise 0.5s ease-out 0.45s both;
        }

        .hero-buttons {
          animation: heroFadeRise 0.45s ease-out 0.55s both;
        }

        .aircraft-float-one {
          animation:
            aircraftEnterLeft 0.6s ease-out 0.2s both,
            floatOne 9s ease-in-out 0.8s infinite;
        }

        .aircraft-float-two {
          animation:
            aircraftEnterRight 0.6s ease-out 0.28s both,
            floatTwo 10s ease-in-out 0.88s infinite;
        }

        .aircraft-float-three {
          animation:
            aircraftEnterLeft 0.6s ease-out 0.36s both,
            floatThree 11s ease-in-out 0.96s infinite;
        }

        .aircraft-float-four {
          animation:
            aircraftEnterRight 0.6s ease-out 0.44s both,
            floatFour 12s ease-in-out 1.04s infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-container,
          .hero-city,
          .hero-heading,
          .hero-subtitle,
          .hero-buttons,
          .aircraft-float-one,
          .aircraft-float-two,
          .aircraft-float-three,
          .aircraft-float-four {
            animation: none;
          }

          .hero-city {
            transition: none;
          }
        }
      `}</style>
    </section>
  )
}
