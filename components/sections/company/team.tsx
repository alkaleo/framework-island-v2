"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

import { TeamCard } from "@/components/cards/team-card"

type CompanyTeamProps = {
  className?: string
}

const teamMembers = [
  {
    name: "Adi Jagannathan",
    role: "FOUNDER & CEO",
    imageSrc: "/images/team/Adi.png",
    imageAlt: "Adi Jagannathan",
    linkedinHref: "https://www.linkedin.com/in/adi-jagannathan/",
  },
  {
    name: "Hannah Hayes",
    role: "VP OF OPERATIONS",
    imageSrc: "/images/team/hannah.webp",
    imageAlt: "Hannah Hayes",
    linkedinHref: "https://www.linkedin.com/in/hannah-hayes-313ba1111/",
  },
  {
    name: "Aleksandr Iurev",
    role: "VP OF ENGINEERING",
    imageSrc: "/images/team/aleksandr.webp",
    imageAlt: "Aleksandr Iurev",
    linkedinHref: "https://www.linkedin.com/in/ayurev/",
  },
] as const

const REVEAL_STAGGER_MS = 90

export function CompanyTeam({ className }: CompanyTeamProps) {
  const gridRef = useRef<HTMLDivElement>(null)
  const [reduceMotion, setReduceMotion] = useState(false)
  const [cardsRevealed, setCardsRevealed] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")

    const syncMotionPreference = () => {
      const reduced = mq.matches
      setReduceMotion(reduced)
      if (reduced) setCardsRevealed(true)
    }

    syncMotionPreference()
    mq.addEventListener("change", syncMotionPreference)

    if (mq.matches) {
      return () => mq.removeEventListener("change", syncMotionPreference)
    }

    const el = gridRef.current
    if (!el) {
      return () => mq.removeEventListener("change", syncMotionPreference)
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setCardsRevealed(true)
            io.disconnect()
            break
          }
        }
      },
      { root: null, rootMargin: "0px 0px -5% 0px", threshold: 0.08 },
    )

    io.observe(el)

    return () => {
      mq.removeEventListener("change", syncMotionPreference)
      io.disconnect()
    }
  }, [])

  return (
    <section
      className={cn(
        "w-full px-20 py-48 md:px-60 md:py-120",
        className,
      )}
    >
      <div className="flex flex-col gap-40">
        <div className="flex flex-col gap-8 md:gap-12">
          <h2 className="text-h2">Team</h2>

          <p className="text-body-md text-text-secondary md:text-body-lg">
            Builders, operators, and engineers behind Framework Island&apos;s
            ventures.
          </p>
        </div>

        <div
          ref={gridRef}
          className="flex flex-col gap-20 md:grid md:grid-cols-3 md:gap-32"
        >
          {teamMembers.map((member, index) => (
            <div
              key={member.name}
              className={cn(
                "min-w-0 transition-[opacity,transform] duration-600 ease-out",
                reduceMotion || cardsRevealed
                  ? "translate-y-0 opacity-100"
                  : "translate-y-100 opacity-0",
              )}
              style={{
                transitionDelay:
                  reduceMotion || !cardsRevealed
                    ? "0ms"
                    : `${index * REVEAL_STAGGER_MS}ms`,
              }}
            >
              <TeamCard
                name={member.name}
                role={member.role}
                imageSrc={member.imageSrc}
                imageAlt={member.imageAlt}
                linkedinHref={member.linkedinHref}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
