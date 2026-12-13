"use client"

import { PlatformInfoCard } from "@/components/cards/platform-info-card"
import { cn } from "@/lib/utils"

type PlatformCard = {
  title: "Technology" | "Operations" | "Intelligence"
  description: string
  imageSrc: string
  imageClassName?: string
}

const platformCards: PlatformCard[] = [
  {
    title: "Technology",
    description:
      "AI infrastructure, integrations, workflows, and development frameworks",
    imageSrc: "/images/illustrations/03.webp",
    imageClassName: "mix-blend-darken",
  },
  {
    title: "Operations",
    description:
      "Execution systems, processes, and playbooks refined through real-world use",
    imageSrc: "/images/illustrations/02.webp",
    imageClassName: "mix-blend-darken",
  },
  {
    title: "Intelligence",
    description:
      "Research, data, and knowledge systems that accelerate decision-making",
    imageSrc: "/images/illustrations/01.webp",
    imageClassName: "mix-blend-multiply",
  },
]

type PlatformV2Props = {
  className?: string
}

export function PlatformV2({ className }: PlatformV2Props) {
  return (
    <section className={cn("w-full", className)}>
      <div className="flex flex-col gap-40 rounded-md bg-surface-secondary px-20 py-48 md:gap-60 md:rounded-lg md:p-60">
        <div className="flex flex-col gap-20 md:gap-24">
          <p className="text-body-md text-brand-primary">Platform</p>

          <div className="flex flex-col gap-8">
            <h2 className="text-h2">One foundation. Multiple companies</h2>
            <p className="text-body-lg text-text-secondary">
              Framework Island develops the technology, systems, and operating
              models used to launch and grow every company we build
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-32 md:flex-row md:items-start md:gap-40">
          {platformCards.map((card, index) => (
            <div
              key={card.title}
              className="group md:flex-1"
              style={{ perspective: "900px" }}
            >
              <div
                className="transition-transform duration-500 ease-out group-hover:[transform:rotateX(4deg)_rotateY(-6deg)_translateY(-4px)]"
                style={{
                  transformStyle: "preserve-3d",
                  transitionDelay: `${index * 40}ms`,
                }}
              >
                <PlatformInfoCard
                  title={card.title}
                  description={card.description}
                  imageSrc={card.imageSrc}
                  imageClassName={card.imageClassName}
                  className="rounded-md bg-surface-primary/0 p-20 transition-colors duration-300 group-hover:bg-surface-primary group-hover:shadow-sm md:p-24"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
