import Image from "next/image"
import { Check } from "lucide-react"

import { cn } from "@/lib/utils"

const BUILDING_SCALE_IMAGE_SRC = "/images/hero/hero-company.webp"

const CLIENT_TRAITS = [
  "founder-led",
  "growing quickly",
  "operationally complex",
  "systems-oriented",
  "and looking for leverage, not another disconnected tool.",
] as const

export type BuildingScaleProps = {
  className?: string
}

export function BuildingScale({ className }: BuildingScaleProps) {
  return (
    <section
      className={cn(
        "w-full min-w-0 max-w-full px-20 py-48 md:px-60 md:py-100",
        className
      )}
    >
      <div className="flex w-full min-w-0 flex-col gap-40 md:flex-row md:gap-40">
        <div className="flex min-w-0 flex-1 flex-col gap-20 md:self-stretch">
          <h2 className="text-h2 text-text-primary">
            <span className="block">Founder-Led Companies</span>
            <span className="block">Building for Scale</span>
          </h2>

          <p className="text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary">
            We work best with companies that are ready to rethink how they
            operate with AI at the core.
          </p>

          <div className="hidden flex-1 md:block" aria-hidden="true" />

          <div className="spin-slow h-64 w-64 shrink-0 md:h-80 md:w-80">
            <Image
              src={BUILDING_SCALE_IMAGE_SRC}
              alt=""
              width={200}
              height={200}
              className="h-full w-full object-contain"
            />
          </div>
        </div>

        <div className="flex min-w-0 flex-1 flex-col gap-24 md:pt-80">
          <div className="flex flex-col gap-12">
            <h3 className="text-h4 text-brand-primary">
              Our clients are typically:
            </h3>

            <ul className="flex w-full flex-col gap-8">
              {CLIENT_TRAITS.map((trait) => (
                <li key={trait} className="flex w-full items-center gap-8">
                  <span
                    aria-hidden="true"
                    className="flex size-[14px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-primary"
                  >
                    <Check
                      className="size-[8px] text-surface-primary"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="min-w-0 flex-1 text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary">
                    {trait}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary">
            Whether you need to connect your systems, build an AI knowledge
            layer, launch a new application, or rethink a critical workflow, we
            build around the way your company actually operates.
          </p>
        </div>
      </div>
    </section>
  )
}
