import type { CSSProperties } from "react"
import Image from "next/image"

import { cn } from "@/lib/utils"

const GROUNDWORK_TICKER_HEADING = "The Building Blocks Are Already There."
const GROUNDWORK_TICKER_DESCRIPTION =
  "We don't start from zero. We combine the infrastructure we've already built with the specific systems your business needs."
const TICKER_MIN_LOGO_COUNT = 24

// Controls the horizontal distance between ticker logos.
const TICKER_LOGO_GAP_CLASS = "gap-32"

const tickerDurationStyle = {
  "--ticker-duration": "90s",
  "--ticker-duration-mobile": "70s",
} as CSSProperties

export type TickerGroundworkLogo = {
  src: string
  alt: string
  width?: number
  height?: number
  className?: string
}

export type TickerGroundworkProps = {
  logos?: TickerGroundworkLogo[]
  className?: string
}

export const DEFAULT_GROUNDWORK_LOGOS: TickerGroundworkLogo[] = [
  {
    src: "/images/logos/aws.png",
    alt: "AWS",
    width: 32,
    height: 32,
  },
  {
    src: "/images/logos/open-ai.png",
    alt: "OpenAI",
    width: 32,
    height: 32,
  },
  {
    src: "/images/logos/claude.png",
    alt: "Claude",
    width: 32,
    height: 32,
  },
  {
    src: "/images/logos/postgres.png",
    alt: "Postgres",
    width: 32,
    height: 32,
  },
  {
    src: "/images/logos/supabase.png",
    alt: "Supabase",
    width: 32,
    height: 32,
  },
  {
    src: "/images/logos/mcp.png",
    alt: "MCP",
    width: 32,
    height: 32,
  },
  {
    src: "/images/logos/cloudflare.png",
    alt: "Cloudflare",
    width: 32,
    height: 32,
  },
  {
    src: "/images/logos/pinecone.png",
    alt: "Pinecone",
    width: 32,
    height: 32,
  },
  {
    src: "/images/logos/slack.png",
    alt: "Slack",
    width: 32,
    height: 32,
  },
  {
    src: "/images/logos/hubspot.png",
    alt: "Hubspot",
    width: 32,
    height: 32,
  },
]

function expandLogosForTrack(
  logos: TickerGroundworkLogo[],
  minCount: number
): Array<TickerGroundworkLogo & { trackKey: string }> {
  if (logos.length === 0) {
    return []
  }

  const expanded: Array<TickerGroundworkLogo & { trackKey: string }> = []
  let cycle = 0

  while (expanded.length < minCount) {
    for (let index = 0; index < logos.length; index += 1) {
      const logo = logos[index]
      expanded.push({
        ...logo,
        trackKey: `${cycle}-${index}`,
      })

      if (expanded.length >= minCount) {
        break
      }
    }
    cycle += 1
  }

  return expanded
}

function TickerGroundworkLogoItem({ logo }: { logo: TickerGroundworkLogo }) {
  const width = logo.width ?? 32
  const height = logo.height ?? 32

  return (
    <div className="flex shrink-0 items-center justify-center mix-blend-luminosity">
      <Image
        src={logo.src}
        alt={logo.alt}
        width={width}
        height={height}
        className={cn("shrink-0 object-contain", logo.className)}
      />
    </div>
  )
}

/** Matches TICKER_LOGO_GAP_CLASS (gap-32) so loop boundaries have the same spacing as between logos. */
function TickerGroupEndSpacer() {
  return <div className="w-32 shrink-0" aria-hidden="true" />
}

type TickerGroundworkGroupProps = {
  logos: Array<TickerGroundworkLogo & { trackKey: string }>
  idPrefix: string
  ariaHidden?: boolean
}

function TickerGroundworkGroup({
  logos,
  idPrefix,
  ariaHidden = false,
}: TickerGroundworkGroupProps) {
  return (
    <div
      className={cn(
        "ticker-group flex shrink-0 items-center",
        TICKER_LOGO_GAP_CLASS
      )}
      aria-hidden={ariaHidden || undefined}
    >
      {logos.map((logo) => (
        <TickerGroundworkLogoItem
          key={`${idPrefix}-${logo.trackKey}`}
          logo={ariaHidden ? { ...logo, alt: "" } : logo}
        />
      ))}
      <TickerGroupEndSpacer />
    </div>
  )
}

export function TickerGroundwork({
  logos = DEFAULT_GROUNDWORK_LOGOS,
  className,
}: TickerGroundworkProps) {
  const groupLogos = expandLogosForTrack(logos, TICKER_MIN_LOGO_COUNT)

  return (
    <section
      className={cn("w-full min-w-0 max-w-full overflow-hidden", className)}
      aria-label="Groundwork partner logos"
    >
      <div className="flex w-full min-w-0 flex-col gap-24 md:gap-40">
        <div className="flex flex-col gap-8">
          <h4 className="text-h4 text-text-primary">
            {GROUNDWORK_TICKER_HEADING}
          </h4>
          <p className="text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary">
            {GROUNDWORK_TICKER_DESCRIPTION}
          </p>
        </div>

        <div
          className="ticker-root w-full overflow-hidden"
          style={tickerDurationStyle}
        >
          <div className="ticker-track flex w-max items-center">
            <TickerGroundworkGroup logos={groupLogos} idPrefix="a" />
            <TickerGroundworkGroup
              logos={groupLogos}
              idPrefix="b"
              ariaHidden
            />
          </div>
        </div>
      </div>
    </section>
  )
}
