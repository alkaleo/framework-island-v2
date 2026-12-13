import Image from "next/image"

import { cn } from "@/lib/utils"

const ECOSYSTEM_ILLUSTRATION_SRC = "/images/illustrations/07.webp"

export type EcosystemProps = {
  className?: string
}

export function Ecosystem({ className }: EcosystemProps) {
  return (
    <section className={cn("w-full min-w-0 max-w-full", className)}>
      <div className="flex w-full min-w-0 flex-col gap-32 overflow-hidden rounded-md bg-text-primary px-20 pb-48 pt-20 md:flex-row md:items-end md:gap-60 md:rounded-lg md:px-60 md:py-80">
        <div className="relative order-1 aspect-square w-full min-w-0 shrink-0 md:order-2 md:h-520 md:w-520">
          <Image
            src={ECOSYSTEM_ILLUSTRATION_SRC}
            alt=""
            fill
            sizes="(min-width: 768px) 520px, 100vw"
            className="object-cover"
          />
        </div>

        <div className="order-2 flex min-w-0 flex-1 flex-col gap-40 md:order-1">
          <h2 className="text-h2">
            <span className="block text-brand-secondary">
              We Build the Systems
            </span>
            <span className="block text-surface-primary">
              We Wish Already Existed
            </span>
          </h2>

          <div className="flex flex-col gap-24">
            <p className="text-body-lg text-surface-primary">
              Groundwork is part of Framework Island, a venture studio that
              builds and invests in companies.
            </p>

            <div className="flex flex-col gap-16 text-body-md font-light text-border">
              <p>
                {
                  "That means we're not just implementing AI for other businesses — we're constantly building and operating AI-native systems ourselves."
                }
              </p>
              <p>
                The infrastructure we develop gets tested in real environments,
                refined through real work, and turned into reusable systems that
                can benefit the next company we work with.
              </p>
              <p className="font-normal text-surface-primary">
                Every project makes the next one better.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
