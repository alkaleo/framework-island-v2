"use client"

import { home, groups, contact } from "@/lib/site-map"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"

import {
  ChatGptIcon,
  ClaudeIcon,
  GeminiIcon,
  GrokIcon,
  PerplexityIcon,
} from "@/components/icons/ai-providers"
import { TextLink } from "@/components/ui/link"
import { askAiProviders } from "@/lib/ask-ai"
import { cn } from "@/lib/utils"

type FooterLink = {
  label: string
  href: string
}

type FooterProps = {
  className?: string
}

const footerQuickLinks: FooterLink[] = [
  { label: "framework island", href: "/" },
  { label: "ventures", href: "/ventures" },
  { label: "groundwork", href: "/groundwork" },
  { label: "company", href: "/company" },
]

const defaultLogo = {
  src: "/logo.svg",
  href: "/",
  alt: "Framework Island",
  width: 273,
  height: 64,
} as const

const groundworkLogo = {
  src: "/logoGroundwork.svg",
  href: "/groundwork",
  alt: "Groundwork",
  width: 273,
  height: 64,
} as const

const askAiIcons = {
  chatgpt: ChatGptIcon,
  claude: ClaudeIcon,
  gemini: GeminiIcon,
  perplexity: PerplexityIcon,
  grok: GrokIcon,
} as const

function AskAiSummary() {
  return (
    <div className="flex max-w-360 flex-col gap-12">
      <p className="text-body-md text-text-primary">
        Ask AI for a summary about Framework Island
      </p>
      <ul className="flex flex-wrap items-center gap-20">
        {askAiProviders.map((provider) => {
          const Icon = askAiIcons[provider.id]

          return (
            <li key={provider.id}>
              <a
                href={provider.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Ask ${provider.label} for a summary about Framework Island`}
                className="inline-flex text-text-secondary transition-colors hover:text-brand-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-brand-primary"
              >
                <Icon />
              </a>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

const socialLinks = [
  {
    label: "linkedin",
    href: "https://www.linkedin.com/company/framework-island/",
  },
  {
    label: "github",
    href: "https://github.com/framework-island",
  },
]

export function Footer({ className }: FooterProps) {
  const pathname = usePathname()
  const isGroundwork = pathname === "/groundwork"
  const logo = isGroundwork ? groundworkLogo : defaultLogo

  return (
    <footer className={cn("w-full", className)}>
      <div
        className={cn(
          "bg-surface-secondary px-20 pt-40 pb-16 md:px-60 md:pt-80 md:pb-20",
          "rounded-md md:rounded-lg"
        )}
      >
        <div className="flex flex-col gap-40 md:flex-row md:gap-40">
          <div className="hidden md:flex md:w-1/2 md:flex-col md:justify-between md:gap-80">
            <div className="flex flex-col gap-24">
              <Link href={logo.href} className="w-fit">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="h-32 w-auto"
                  priority
                />
              </Link>
              <AskAiSummary />
            </div>

            <Image
              src="/images/footer/footer-city.webp"
              alt=""
              width={800}
              height={200}
              className="w-full max-w-360 object-contain object-left"
            />
          </div>

          <div className="flex flex-col gap-40 md:w-1/2 md:flex-row md:gap-40">
            <div className="flex flex-col gap-24 md:hidden">
              <Link href={logo.href} className="w-fit">
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={logo.width}
                  height={logo.height}
                  className="h-32 w-auto"
                  priority
                />
              </Link>
              <AskAiSummary />
            </div>

            <div className="grid grid-cols-2 gap-x-32 gap-y-32 md:flex md:flex-1 md:gap-40">
              <div className="flex flex-col gap-24 md:flex-1 md:gap-20">
                <p className="text-body-md uppercase text-brand-primary">
                  Quicklinks
                </p>

                <ul className="flex flex-col gap-20 md:gap-16">
                  {(isGroundwork ? footerQuickLinks : [home, ...groups, contact]).map((item) => (
                    <li key={item.href}>
                      <TextLink href={item.href}>{item.label}</TextLink>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex h-full flex-col justify-between gap-24 md:gap-20">
                <div className="flex flex-col gap-24 md:gap-20">
                  <p className="text-body-md uppercase text-brand-primary">
                    Get Social
                  </p>

                  <ul className="flex flex-col gap-20 md:gap-16">
                    {socialLinks.map((item) => (
                      <li key={item.label}>
                        <TextLink
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-body-lg text-text-primary transition-colors hover:text-brand-primary"
                        >
                          {item.label}
                        </TextLink>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-2 items-center gap-8 sm:gap-16">
                  <Image
                    src="/images/badges/aws-partner.png"
                    alt="AWS Partner — Select Tier Services"
                    width={120}
                    height={120}
                    className="aspect-square h-auto w-full max-w-64"
                  />
                  <Image
                    src="/images/badges/hubspot-for-startups-partner.png"
                    alt="HubSpot for Startups — Approved Partner"
                    width={120}
                    height={120}
                    className="aspect-square h-auto w-full max-w-64"
                  />
                </div>
              </div>
            </div>

            <div className="md:hidden">
              <Image
                src="/images/footer/footer-city.webp"
                alt=""
                width={800}
                height={200}
                className="w-full max-w-360 object-contain object-left"
              />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
