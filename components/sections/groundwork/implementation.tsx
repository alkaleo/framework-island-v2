import Image from "next/image"
import { Fragment } from "react"

import { SideCard } from "@/components/cards/side-card"
import { cn } from "@/lib/utils"

const GROUNDWORK_LOGOMARK_SRC = "/logomarkGroundwork.svg"

const IMPLEMENTATION_AREAS = [
  {
    eyebrow: "SECOND BRAIN — FROM $350",
    title: "A Personal AI System That Knows Your Work",
    description:
      "Start with an audit to map your tools and workflows, or go deeper with our 4-week BASB program to build a personal AI system around how you work.",
  },
  {
    eyebrow: "COMPANY BRAIN — FROM $2,500",
    title: "Your Team's Knowledge, Captured",
    description:
      "Capture and connect your team's conversations, systems, and knowledge into one AI-accessible foundation, with ongoing architecture and monthly maintenance as you grow.",
  },
  {
    eyebrow: "SEMI-CUSTOM — FROM $2,500",
    title: "Repeatable AI Architectures, Customized to You",
    description:
      "Proven architectures for common jobs — onboarding, document intelligence, revenue follow-up, CRM integration, and more — customized to your workflow.",
  },
  {
    eyebrow: "FULLY CUSTOM — FROM $100,000",
    title: "A Bespoke Platform Built Around Your Business",
    description:
      "When your problem doesn't fit an existing architecture, we design and build a custom SaaS platform from the ground up around your specific business.",
  },
] as const

export type ImplementationProps = {
  className?: string
}

export function Implementation({ className }: ImplementationProps) {
  return (
    <section
      className={cn(
        "w-full min-w-0 max-w-full overflow-hidden rounded-t-md border-b-[0.5px] border-border bg-gradient-to-b from-surface-secondary to-surface-primary px-20 py-48 md:rounded-t-lg md:px-60 md:py-100",
        className
      )}
    >
      <div className="flex w-full min-w-0 flex-col gap-40 md:flex-row md:items-stretch md:gap-60">
        <div className="flex min-w-0 flex-1 flex-col gap-24 md:self-stretch">
          <div className="flex flex-col gap-8 md:flex-1">
            <h2 className="text-h2 text-text-primary">Menu of Services</h2>
            <div className="flex flex-col gap-20 text-body-lg font-light text-text-secondary">
              <p>
                {
                  "From a one-time audit to a fully custom platform, Groundwork meets you wherever you're starting."
                }
              </p>
              <p>
                {
                  "Pick the level of support that fits today — or book a call and we'll help you figure it out."
                }
              </p>
            </div>
          </div>

          <Image
            src={GROUNDWORK_LOGOMARK_SRC}
            alt=""
            width={200}
            height={200}
            className="h-80 w-80 shrink-0 md:h-200 md:w-200"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-32 md:justify-center">
          {IMPLEMENTATION_AREAS.map((area, index) => (
            <Fragment key={area.eyebrow}>
              {index > 0 ? (
                <div
                  className="h-[0.5px] w-full shrink-0 bg-border"
                  aria-hidden="true"
                />
              ) : null}
              <SideCard
                eyebrow={area.eyebrow}
                title={area.title}
                description={area.description}
                titleTone="primary"
                className="w-full min-w-0"
              />
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  )
}
