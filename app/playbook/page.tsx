"use client"

import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Globe,
  Mail,
  Menu,
  Minus,
  Play,
  Plus,
  Search,
  User,
  X,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { TextField } from "@/components/ui/text-field"
import { Dropdown, DropdownItem, DropdownList } from "@/components/ui/dropdown"
import { Footer } from "@/components/blocks/footer"
import { FooterBottom } from "@/components/blocks/footer-bottom"
import { InnerPageHero } from "@/components/blocks/inner-page-hero"
import { Navigation } from "@/components/blocks/navigation"
import { Link } from "@/components/ui/link"
import { IconButton } from "@/components/ui/icon-button"
import { PortfolioSlider } from "@/components/blocks/portfolio-slider"
import { SliderControls } from "@/components/ui/slider-controls"
import { TestimonialSlider } from "@/components/slider/testimonial-slider"
import { Breadcrumb } from "@/components/ui/breadcrumb"
import { Pill } from "@/components/ui/pill"
import { ProjectSlider } from "@/components/ui/project-slider"
import { Ticker } from "@/components/ticker/ticker-principles"
import { TickerGroundwork } from "@/components/ticker/ticker-groundwork"
import { ContentCard } from "@/components/cards/content-card"
import { ShareLinks } from "@/components/ui/share-links"
import { ContactForm } from "@/components/sections/contact/contact-form"
import { RelatedResources } from "@/components/sections/resources/related-resources"
import { ResourceDetailContent } from "@/components/sections/resources/resource-detail-content"
import { TeamCard } from "@/components/cards/team-card"
import { PlatformDetailCard } from "@/components/cards/platform-detail-card"
import { PlatformInfoCard } from "@/components/cards/platform-info-card"
import { OrderCard } from "@/components/cards/order-card"
import { SideCard } from "@/components/cards/side-card"
import { StatsCard } from "@/components/cards/stats-card"
import { PlaybookList } from "@/components/playbook/playbook-list"
import { useState } from "react"

const playbookListExamples = {
  unordered: [
    "Move quickly,",
    "Stay aligned with principles,",
    "Ship durable foundations.",
  ],
  ordered: [
    "Move quickly,",
    "Stay aligned with principles,",
    "Ship durable foundations.",
  ],
} as const

const tabs = ["Foundation", "Components", "Blocks"] as const

type Tab = (typeof tabs)[number]

const colors = [
  ["Brand Primary", "#006875", "bg-brand-primary"],
  ["Brand Secondary", "#E95900", "bg-brand-secondary"],
  ["Surface Primary", "#FFFFFF", "bg-surface-primary"],
  ["Surface Secondary", "#FAF9F4", "bg-surface-secondary"],
  ["Text Primary", "#151413", "bg-text-primary"],
  ["Text Secondary", "#575757", "bg-text-secondary"],
  ["Border", "#D5D3CB", "bg-border"],
]

const typography = [
  ["Display", "text-display", "40/48 mobile · 64/80 desktop"],
  ["H1", "text-h1", "36/44 mobile · 56/64 desktop"],
  ["H2", "text-h2", "32/40 mobile · 40/52 desktop"],
  ["H3", "text-h3", "24/32 mobile · 28/36 desktop"],
  ["H4", "text-h4", "20/28 mobile · 24/32 desktop"],
  ["Body LG", "text-body-lg", "18/28"],
  ["Body MD", "text-body-md", "16/24"],
  ["Body SM", "text-body-sm", "14/20"],
  ["Label", "text-label", "12/16"],
]

const radius = [
  ["XS", "12px", "rounded-xs"],
  ["SM", "16px", "rounded-sm"],
  ["MD", "20px", "rounded-md"],
  ["LG", "32px", "rounded-lg"],
  ["Full", "999px", "rounded-full"],
]

const spacing = [
  ["2", "2px", "w-2"],
  ["4", "4px", "w-4"],
  ["8", "8px", "w-8"],
  ["12", "12px", "w-12"],
  ["16", "16px", "w-16"],
  ["20", "20px", "w-20"],
  ["24", "24px", "w-24"],
  ["32", "32px", "w-32"],
  ["40", "40px", "w-40"],
  ["48", "48px", "w-48"],
  ["64", "64px", "w-64"],
  ["80", "80px", "w-80"],
  ["120", "120px", "w-120"],
  ["160", "160px", "w-160"],
  ["200", "200px", "w-200"],
]

const icons = [
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
  Menu,
  X,
  Search,
  Plus,
  Minus,
  Check,
  ExternalLink,
  Mail,
  User,
  Calendar,
  Globe,
  Play,
  Download,
]

export default function PlaybookPage() {
  const [activeTab, setActiveTab] = useState<Tab>("Foundation")

  return (
    <main className="min-h-screen bg-surface-primary text-text-primary">
      <div className="px-24 py-48">
        <header className="mb-48">
          <p className="text-label text-text-secondary">PLAYBOOK</p>
          <h1 className="mt-8 text-display">Design System</h1>
          <p className="mt-16 text-body-lg text-text-secondary">
            Foundation tokens, reusable components and larger page blocks.
          </p>
        </header>

        <div className="mb-48 flex flex-wrap gap-8 border-b border-border pb-16">
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={[
                "rounded-full border px-20 py-8 text-body-sm transition-colors",
                activeTab === tab
                  ? "border-text-primary bg-text-primary text-surface-primary"
                  : "border-border bg-surface-primary text-text-secondary hover:border-text-primary hover:text-text-primary",
              ].join(" ")}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "Foundation" && <FoundationTab />}
        {activeTab === "Components" && <ComponentsTab />}
        {activeTab === "Blocks" && <BlocksTab />}
      </div>
    </main>
  )
}

function FoundationTab() {
  return (
    <div className="space-y-64">
      <ColorsSection />
      <TypographySection />
      <RadiusSection />
      <SpacingSection />
      <IconsSection />
    </div>
  )
}

function ComponentsTab() {
  return (
    <div className="space-y-64">
      <section className="space-y-24">
        <SectionHeader
          eyebrow="COMPONENTS"
          title="Button"
          description="Fill, stroke, and strokeAccent variants — strokeAccent uses brand-secondary with the fill hover slide."
        />

        <div className="rounded-md border border-border bg-surface-secondary p-32">
          <div className="grid gap-32">
            <ButtonRow title="Small">
              <Button size="small" variant="fill">
                Get in Touch
              </Button>
              <Button size="small" variant="stroke">
                Get in Touch
              </Button>
              <Button size="small" variant="strokeAccent">
                Get in Touch
              </Button>
              <Button size="small" variant="fill" disabled>
                Get in Touch
              </Button>
              <Button size="small" variant="stroke" disabled>
                Get in Touch
              </Button>
              <Button size="small" variant="strokeAccent" disabled>
                Get in Touch
              </Button>
            </ButtonRow>

            <ButtonRow title="Large">
              <Button size="large" variant="fill">
                Get in Touch
              </Button>
              <Button size="large" variant="stroke">
                Get in Touch
              </Button>
              <Button size="large" variant="strokeAccent">
                Get in Touch
              </Button>
              <Button size="large" variant="fill" disabled>
                Get in Touch
              </Button>
              <Button size="large" variant="stroke" disabled>
                Get in Touch
              </Button>
              <Button size="large" variant="strokeAccent" disabled>
                Get in Touch
              </Button>
            </ButtonRow>
          </div>
        </div>
      </section>

      <section className="space-y-24">
        <SectionHeader
          eyebrow="COMPONENTS"
          title="Text Field"
          description="Label, input, and helper or error text aligned to the Framework Island Figma field pattern."
        />

        <div className="rounded-md border border-border bg-surface-secondary p-32">
          <div className="grid max-w-600 gap-32">
            <TextField label="First Name" placeholder="ie. text" required />

            <TextField
              label="First Name"
              placeholder="ie. text"
              helperText="Use your legal first name as it appears on documents."
            />

            <TextField
              label="First Name"
              placeholder="ie. text"
              defaultValue="Johnatan"
              helperText="Error message here"
              error
            />

            <TextField
              label="First Name"
              placeholder="ie. text"
              disabled
            />
          </div>
        </div>
      </section>

      <section className="space-y-24">
        <SectionHeader
          eyebrow="COMPONENTS"
          title="Checkbox"
          description="Square control from Figma (node 397:2461): unchecked surface + border, checked text-primary fill with surface check, muted disabled states."
        />

        <div className="rounded-md border border-border bg-surface-secondary p-32">
          <div className="grid gap-32">
            <CheckboxRow title="States">
              <Checkbox aria-label="Unchecked" />
              <Checkbox defaultChecked aria-label="Checked" />
              <Checkbox disabled aria-label="Disabled unchecked" />
              <Checkbox disabled defaultChecked aria-label="Disabled checked" />
            </CheckboxRow>

            <CheckboxRow title="With label">
              <label className="flex cursor-pointer items-center gap-12">
                <Checkbox name="playbook-checkbox-demo" />
                <span className="text-body-md text-text-primary">
                  Remember my preferences
                </span>
              </label>
            </CheckboxRow>
          </div>
        </div>
      </section>

      <section className="space-y-24">
        <SectionHeader
          eyebrow="COMPONENTS"
          title="Dropdown Item"
          description="Single list option row for future dropdown and listbox patterns. Not a full menu yet."
        />

        <div className="rounded-md border border-border bg-surface-secondary p-32">
          <div
            role="listbox"
            aria-label="Dropdown item examples"
            className="flex max-w-600 flex-col gap-8 rounded-xs border border-border bg-surface-primary p-8"
          >
            <DropdownItem label="Select value" />
            <DropdownItem label="Select value" selected />
            <DropdownItem label="Select value" disabled />
          </div>
        </div>
      </section>

      <section className="space-y-24">
        <SectionHeader
          eyebrow="COMPONENTS"
          title="Dropdown List"
          description="Floating list on md+ and bottom drawer with overlay below md. Uses DropdownItem rows; trigger not included yet."
        />

        <div className="rounded-md border border-border bg-surface-secondary p-32">
          <DropdownListPlaybookDemo />
        </div>
      </section>

      <section className="space-y-24">
        <SectionHeader
          eyebrow="COMPONENTS"
          title="Dropdown"
          description="Trigger plus DropdownList: anchored panel on md+, bottom drawer below md. Composes DropdownItem via DropdownList."
        />

        <div className="rounded-md border border-border bg-surface-secondary p-32">
          <DropdownPlaybookDemos />
        </div>
      </section>

      <section className="space-y-24">
        <SectionHeader
          eyebrow="COMPONENTS"
          title="Contact Form"
          description="Full contact intake layout: TextField rows, partnership Dropdown, and submit. Validation runs on submit; wire to the contact API when ready."
        />

        <div className="rounded-md border border-border bg-surface-secondary p-32">
          <div className="max-w-640">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="space-y-24">
        <SectionHeader
          eyebrow="COMPONENTS"
          title="Link"
          description="Text links with optional icons and token-based states."
        />

        <div className="rounded-md border border-border bg-surface-secondary p-32">
          <div className="grid gap-32">
            <LinkRow title="Normal">
              <Link>Learn more</Link>

              <Link tone="accent">Learn more</Link>

              <Link disabled>Learn more</Link>

              <Link iconRight={<ChevronRight className="h-20 w-20" />}>
                Learn more
              </Link>

              <Link tone="accent" iconRight={<ChevronRight className="h-20 w-20" />}>
                Learn more
              </Link>
            </LinkRow>

            <LinkRow title="Small">
              <Link size="small">Learn more</Link>

              <Link size="small" tone="accent">
                Learn more
              </Link>

              <Link size="small" disabled>
                Learn more
              </Link>

              <Link size="small" iconRight={<ChevronRight className="h-20 w-20" />}>
                Learn more
              </Link>

              <Link
                size="small"
                tone="accent"
                iconRight={<ChevronRight className="h-20 w-20" />}
              >
                Learn more
              </Link>
            </LinkRow>
          </div>
        </div>
      </section>
      <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Icon Button"
        description="Circular icon-only button used for navigation and actions."
      />

      <div className="rounded-md border border-border bg-surface-secondary p-32">
        <div className="grid gap-32">

          <IconButtonRow title="Default">
            <IconButton icon={<Menu className="h-20 w-20" />} />
            <IconButton icon={<X className="h-20 w-20" />} />
          </IconButtonRow>

          <IconButtonRow title="Active">
            <IconButton icon={<Menu className="h-20 w-20" />} tone="active" />
            <IconButton icon={<X className="h-20 w-20" />} tone="active" />
          </IconButtonRow>

          <IconButtonRow title="Disabled">
            <IconButton icon={<Menu className="h-20 w-20" />} disabled />
            <IconButton icon={<X className="h-20 w-20" />} disabled />
          </IconButtonRow>

        </div>
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Slider Controls"
        description="Dots, arrows, or combined pill from Figma; replaces separate carousel arrows and slider dot strips."
      />

      <div className="rounded-md border border-border bg-surface-secondary p-32">
        <SliderControlsPlaybook />
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="TestimonialSlider"
        description="Quote, attribution, and dot controls for the Home Work testimonial block (3 slides, loops via dots and arrow keys)."
      />

      <div className="min-w-0 overflow-hidden rounded-md border border-border bg-surface-secondary p-32">
        <TestimonialSlider />
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Breadcrumb"
        description="Navigation trail for article and nested pages."
      />

      <div className="rounded-md border border-border bg-surface-secondary p-32">
        <Breadcrumb
          items={[
            { label: "templates", href: "/resources#guides" },
            { label: "The 2026 State of Marketing Report" },
          ]}
        />
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Share links"
        description="Social share row for resource detail pages (LinkedIn, Facebook, X)."
      />

      <div className="rounded-md border border-border bg-surface-secondary p-32">
        <ShareLinks />
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Pill"
        description="Compact label/tag component for venture and project states."
      />

      <div className="rounded-md border border-border bg-surface-secondary p-32">
        <div className="flex flex-wrap items-center gap-16">
          <Pill>VENTURE</Pill>
          <Pill tone="project">PROJECT</Pill>
        </div>
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Ticker"
        description="Horizontal infinite marquee. Animation slows on hover."
      />

      <div className="overflow-hidden rounded-md border border-border bg-surface-secondary p-32">
        <Ticker>
          <ContentCard
            variant="principle"
            number={1}
            title="Embrace Change"
            description="Change is like throwing a rock in the water, it creates waves but the water always settles, and always faster that you expect."
          />
          <ContentCard
            variant="principle"
            number={2}
            title="Embrace Change"
            description="Change is like throwing a rock in the water, it creates waves but the water always settles, and always faster that you expect."
          />
          <ContentCard
            variant="principle"
            number={3}
            title="Embrace Change"
            description="Change is like throwing a rock in the water, it creates waves but the water always settles, and always faster that you expect."
          />
        </Ticker>
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Ticker Groundwork"
        description="Heading plus logo marquee for Groundwork — mix-blend-luminosity logos, gap-32, responsive type from Figma."
      />

      <div className="overflow-hidden rounded-md border border-border bg-surface-secondary p-32">
        <TickerGroundwork />
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Platform Info Card"
        description="Description and list variants — bare illustration, responsive title, and PlaybookList for checklist copy."
      />

      <div className="rounded-md border border-border bg-surface-secondary p-32">
        <div className="flex flex-col gap-40 md:flex-row md:items-start md:gap-48">
          <PlatformInfoCard
            variant="description"
            title="Code"
            description="Auth, billing, dashboards, agents, integrations. The plumbing every SaaS company rebuilds — written once."
            imageSrc="/images/illustration-1.webp"
            imageClassName="mix-blend-darken"
          />
          <PlatformInfoCard
            variant="list"
            title="We work best with companies that:"
            items={[
              "Move quickly,",
              "value operational leverage,",
              "and are ready to rethink operations for an AI-native future.",
            ]}
            imageSrc="/images/illustration-2.webp"
            imageClassName="mix-blend-darken"
          />
        </div>
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Stats Card"
        description="Metric value, brand title, and secondary description from Figma (node 4811-2411)."
      />

      <div className="rounded-md border border-border bg-surface-secondary p-32">
        <StatsCard
          value="250+"
          title="Prebuilt Components"
          description="Reusable operational modules, integrations, workflows, and AI infrastructure building blocks."
        />
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Side Card"
        description="Compact title, body copy, and optional TextLink CTA from Figma (node 4815-2548)."
      />

      <div className="rounded-md border border-border bg-surface-secondary p-32">
        <SideCard
          title="02 Partner"
          description="You have an existing company. We retrofit it with agents, rebuild the operating loop, share in the upside."
          ctaLabel="Talk to us"
          href="#"
        />
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Order Card"
        description="Step index, primary title, and secondary body from Figma (node 4815-2699)."
      />

      <div className="rounded-md border border-border bg-surface-secondary p-32">
        <div className="flex max-w-720 flex-col gap-40">
          <OrderCard
            index="01"
            title="Understand the Operation"
            description="We work closely with leadership teams to understand how information, workflows, and decision-making currently move throughout the organization."
          />
          <OrderCard
            index="02"
            title="Design the Agent Layer"
            description="We map where agents plug in, what they automate, and how humans stay in the loop across the operating system."
          />
        </div>
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Playbook List"
        description="Icon and numbered list rows from Figma — custom markers, body-md copy, and token spacing."
      />

      <div className="rounded-md border border-border bg-surface-secondary p-32">
        <div className="grid grid-cols-1 gap-40 md:grid-cols-2 md:gap-48">
          <div>
            <p className="mb-16 text-label text-text-secondary">Unordered</p>
            <PlaybookList
              variant="unordered"
              items={[...playbookListExamples.unordered]}
            />
          </div>
          <div>
            <p className="mb-16 text-label text-text-secondary">Ordered</p>
            <PlaybookList variant="ordered" items={[...playbookListExamples.ordered]} />
          </div>
        </div>
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="SECTIONS"
        title="Platform Detail Card"
        description="Numbered title and description card used in Platform layer sections."
      />

      <div className="rounded-md border border-border bg-surface-secondary p-32">
        <div className="grid grid-cols-1 gap-16 md:grid-cols-2">
          <PlatformDetailCard
            number={1}
            title="How we Sprint."
            description="Weekly cadence, planning rhythm, retro structure. Same operating beat across every company."
          />
          <PlatformDetailCard
            number={2}
            title="Principles"
            description="Same set of timeless subjective principles that power decision making across venture."
          />
        </div>
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="COMPONENTS"
        title="Content Card"
        description="Principle, blog, and template variants share surface, border, radius, and hover lift. Principle tiles can swap the number for an illustration on hover when media props are provided."
      />

      <div className="space-y-40 rounded-md border border-border bg-surface-secondary p-32">
        <div>
          <p className="mb-16 text-label text-text-secondary">Default (hover for motion)</p>
          <div className="grid w-full grid-cols-1 gap-24 md:grid-cols-3 md:gap-20">
            <ContentCard
              variant="principle"
              number={1}
              title="Embrace Change"
              description="Change is like throwing a rock in the water, it creates waves but the water always settles, and always faster that you expect."
              illustrationSrc="/images/illustration-1.webp"
              illustrationAlt=""
            />
            <ContentCard
              variant="blog"
              imageSrc="/images/illustration-2.webp"
              imageAlt="Abstract product illustration"
              date="May 12, 2026"
              author="Framework Island"
              title="Design tokens in practice"
              description="How we map Figma spacing and radius into globals and Tailwind utilities."
            />
            <ContentCard
              variant="template"
              iconSrc="/images/illustration-2.webp"
              imageAlt="Template thumbnail illustration"
              category="Templates"
              title="Quarterly review"
              description="A starting layout for internal reviews and venture updates."
            />
          </div>
        </div>

        <div>
          <p className="mb-16 text-label text-text-secondary">
            Hover appearance (lift + shadow, static preview)
          </p>
          <div className="grid w-full grid-cols-1 gap-24 md:grid-cols-3 md:gap-20">
            <div className="-translate-y-[var(--spacing-4)] shadow-md">
              <ContentCard
                className="pointer-events-none"
                variant="principle"
                number={2}
                title="Embrace Change"
                description="Change is like throwing a rock in the water, it creates waves but the water always settles, and always faster that you expect."
                illustrationSrc="/images/illustration-1.webp"
                illustrationAlt=""
              />
            </div>
            <div className="-translate-y-[var(--spacing-4)] shadow-md">
              <ContentCard
                className="pointer-events-none"
                variant="blog"
                imageSrc="/images/illustration-1.webp"
                imageAlt="Abstract product illustration"
                date="May 12, 2026"
                author="Framework Island"
                title="Design tokens in practice"
                description="How we map Figma spacing and radius into globals and Tailwind utilities."
              />
            </div>
            <div className="-translate-y-[var(--spacing-4)] shadow-md">
              <ContentCard
                className="pointer-events-none"
                variant="template"
                iconSrc="/images/illustration-2.webp"
                imageAlt="Template thumbnail illustration"
                category="Templates"
                title="Quarterly review"
                description="A starting layout for internal reviews and venture updates."
              />
            </div>
          </div>
        </div>
      </div>
    </section>
    <section className="space-y-24">
      <SectionHeader
        eyebrow="SECTIONS"
        title="Team Card"
        description="Team member card with avatar, role, name, and LinkedIn icon."
      />

      <div className="rounded-md border border-border bg-surface-secondary p-32">
        <TeamCard
          name="Adi Jagannathan"
          role="FOUNDER & CEO"
          imageSrc="/images/team/Adi.png"
          imageAlt="Adi Jagannathan"
        />
      </div>
    </section>
    </div>
  )
}

function BlocksTab() {
  return (
    <div className="space-y-64">
      <section className="space-y-24">
        <SectionHeader
          eyebrow="BLOCKS"
          title="Navigation"
          description="Responsive primary navigation based on the selected Figma component and implemented with existing token classes."
        />

        <div className="rounded-md border border-border bg-surface-secondary p-20 md:p-32">
          <div className="overflow-hidden rounded-sm border border-border bg-surface-primary">
            <Navigation />
          </div>
        </div>
      </section>

      <section className="space-y-24">
        <SectionHeader
          eyebrow="BLOCKS"
          title="Footer"
          description="Responsive footer block based on the selected Figma component and implemented with existing token classes."
        />

        <div className="rounded-md border border-border bg-surface-secondary p-20 md:p-32">
          <div className="overflow-hidden rounded-sm border border-border bg-surface-primary p-20 md:p-32">
            <Footer />
          </div>
        </div>
      </section>
      <section className="space-y-24">
        <SectionHeader
          eyebrow="BLOCKS"
          title="Portfolio Slider"
          description="Interactive portfolio section with company details and carousel controls."
        />

        <div className="rounded-md border border-border bg-surface-primary p-32">
          <PortfolioSlider />
        </div>
      </section>
      <section className="space-y-24">
        <SectionHeader
          eyebrow="BLOCKS"
          title="Inner Page Hero — Inner"
          description="Inner page hero variant with title, description, and bottom-right illustration."
        />

        <div className="rounded-md border border-border bg-surface-primary p-32">
          <InnerPageHero
            variant="inner"
            title="ventures."
            description="We build AI-first ventures that solve two problems: how groups remember what they know, and how they show up for each other."
            imageSrc="/images/hero-4.webp"
            imageAlt="Inner page hero illustration"
          />
        </div>
      </section>
      <section className="space-y-24">
        <SectionHeader
          eyebrow="BLOCKS"
          title="Inner Page Hero — Article"
          description="Article hero variant with breadcrumb, media, download action, and meta."
        />

        <div className="rounded-md border border-border bg-surface-primary p-32">
          <InnerPageHero
            variant="article"
            title="The 2026 State of Marketing Report"
            imageSrc="/images/ventures-project-01.svg"
            imageAlt="Article hero cover"
            breadcrumb={[
              { label: "templates", href: "/resources#guides" },
              { label: "The 2026 State of Marketing Report" },
            ]}
            actionLabel="Download report"
            actionHref="#download"
            meta={
              <>
                {"May 20, 2026 by "}
                <span className="text-brand-primary">Willy Gore</span>
              </>
            }
          />
        </div>
      </section>
      <section className="space-y-24">
        <SectionHeader
          eyebrow="BLOCKS"
          title="Inner Page Hero — Legal"
          description="Legal/content hero for Terms and Privacy. Reuse InnerPageHero with variant='legal' — do not create a separate hero component."
        />

        <div className="flex flex-col gap-32 rounded-md border border-border bg-surface-primary p-32">
          <InnerPageHero
            variant="legal"
            title="terms of service"
            description="Effective Date: June 1st, 2026"
          />
          <InnerPageHero
            variant="legal"
            title="privacy policy"
            description="Effective Date: June 1st, 2026"
          />
        </div>
      </section>
      <section className="space-y-24">
        <SectionHeader
          eyebrow="BLOCKS"
          title="Resource detail content"
          description="Static article body used on blog and template detail routes under /resources."
        />

        <div className="rounded-md border border-border bg-surface-primary p-32">
          <div className="flex w-full justify-center">
            <ResourceDetailContent />
          </div>
        </div>
      </section>
      <section className="space-y-24">
        <SectionHeader
          eyebrow="BLOCKS"
          title="Related resources"
          description="Related articles grid with ContentCard blog tiles linking to detail routes."
        />

        <div className="rounded-md border border-border bg-surface-primary p-32">
          <div className="flex w-full justify-center">
            <RelatedResources
              items={[
                {
                  href: "/resources/blog/stop-switching-tools",
                  imageSrc: "/images/ventures-project-02.svg",
                  imageAlt: "Related article preview",
                  date: "May 20, 2026",
                  author: "Willy Gore",
                  title: "Stop switching tools.",
                  description:
                    "Placeholder summary for a related article on the resources detail template.",
                },
                {
                  href: "/resources/blog/notes-from-the-studio-1",
                  imageSrc: "/images/ventures-project-03.svg",
                  imageAlt: "Second related article preview",
                  date: "May 1, 2026",
                  author: "Framework Island",
                  title: "Notes from the studio 1.",
                  description:
                    "Placeholder summary for a second related article card in the playbook preview.",
                },
              ]}
            />
          </div>
        </div>
      </section>
      <section className="space-y-24">
        <SectionHeader
          eyebrow="BLOCKS"
          title="Footer Bottom"
          description="Reusable legal/copyright footer strip."
        />

        <div className="rounded-md border border-border bg-surface-primary p-32">
          <FooterBottom />
        </div>
      </section>
      <section className="space-y-24">
        <SectionHeader
          eyebrow="BLOCKS"
          title="Project Slider"
          description="Ventures project/media slider with caption and dot controls."
        />

        <div className="rounded-md border border-border bg-surface-primary p-32">
          <ProjectSlider
            images={[
              "/images/ventures/skywolf/skywolf-1.webp",
              "/images/ventures/skywolf/skywolf-2.webp",
              "/images/ventures/skywolf/skywolf-3.webp",
            ]}
            imageAltPrefix="Skywolf project"
            title="Skywolf"
            logoSrc="/images/ventures/skywolf/skywolf.webp"
            logoAlt="Skywolf logo"
            caption="Legislative Intelligence • GovTech Platform"
          />
        </div>
      </section>
    </div>
  )
}

function ColorsSection() {
  return (
    <section className="space-y-16">
      <SectionHeader
        eyebrow="FOUNDATION"
        title="Colors"
        description="Core brand, surface, text and border tokens."
      />

      <div className="grid grid-cols-1 gap-16 md:grid-cols-2 lg:grid-cols-3">
        {colors.map(([name, value, className]) => (
          <div
            key={name}
            className="rounded-md border border-border bg-surface-primary p-16 shadow-sm"
          >
            <div className={`h-80 ${className}`} />
            <div className="mt-16">
              <p className="text-body-md">{name}</p>
              <p className="mt-4 text-body-sm text-text-secondary">{value}</p>
              <p className="mt-8 text-label text-text-secondary">{className}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function TypographySection() {
  return (
    <section className="space-y-16">
      <SectionHeader
        eyebrow="FOUNDATION"
        title="Typography"
        description="Responsive Lexend type scale."
      />

      <div className="rounded-md border border-border bg-surface-primary">
        {typography.map(([name, className, value]) => (
          <div key={name} className="border-b border-border p-20 last:border-b-0">
            <div className="mb-12 flex flex-wrap items-center gap-8">
              <p className="text-label text-text-secondary">{name}</p>
              <p className="text-label text-text-secondary">{value}</p>
              <p className="text-label text-text-secondary">{className}</p>
            </div>
            <p className={`${className} text-text-primary`}>
              The quick brown fox jumps over the lazy dog.
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

function RadiusSection() {
  return (
    <section className="space-y-16">
      <SectionHeader
        eyebrow="FOUNDATION"
        title="Radius"
        description="Corner radius tokens for surfaces and controls."
      />

      <div className="grid grid-cols-1 gap-16 md:grid-cols-5">
        {radius.map(([name, value, className]) => (
          <div key={name} className="border border-border bg-surface-secondary p-16">
            <div className={`h-80 bg-brand-primary ${className}`} />
            <p className="mt-16 text-body-md">{name}</p>
            <p className="text-body-sm text-text-secondary">{value}</p>
            <p className="mt-8 text-label text-text-secondary">{className}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function SpacingSection() {
  return (
    <section className="space-y-16">
      <SectionHeader
        eyebrow="FOUNDATION"
        title="Spacing"
        description="Size tokens used for padding, margin, gap, width and height."
      />

      <div className="rounded-md border border-border bg-surface-primary p-20">
        <div className="space-y-12">
          {spacing.map(([name, value, widthClass]) => (
            <div key={name} className="grid grid-cols-3 items-center gap-16">
              <p className="text-label text-text-secondary">{value}</p>
              <div className="h-16 rounded-full bg-surface-secondary">
                <div className={`h-16 rounded-full bg-brand-primary ${widthClass}`} />
              </div>
              <p className="text-label text-text-secondary">{widthClass}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function IconsSection() {
  return (
    <section className="space-y-16">
      <SectionHeader
        eyebrow="FOUNDATION"
        title="Icons"
        description="Core Lucide icons likely used across navigation, links, controls and content."
      />

      <div className="grid grid-cols-2 gap-16 md:grid-cols-4 lg:grid-cols-6">
        {icons.map((Icon) => (
          <div
            key={Icon.displayName}
            className="flex items-center gap-12 rounded-md border border-border bg-surface-primary p-16"
          >
            <Icon className="h-20 w-20 text-text-primary" strokeWidth={1.75} />
            <p className="text-body-sm text-text-secondary">{Icon.displayName}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description: string
}) {
  return (
    <div>
      <p className="text-label text-text-secondary">{eyebrow}</p>
      <h2 className="mt-8 text-h2">{title}</h2>
      <p className="mt-8 text-body-md text-text-secondary">{description}</p>
    </div>
  )
}

function ButtonRow({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <p className="mb-12 text-label text-text-secondary">{title}</p>
      <div className="flex flex-wrap items-center gap-16">{children}</div>
    </div>
  )
}

function CheckboxRow({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <p className="mb-12 text-label text-text-secondary">{title}</p>
      <div className="flex flex-wrap items-center gap-24">{children}</div>
    </div>
  )
}

function LinkRow({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <p className="mb-12 text-label text-text-secondary">{title}</p>
      <div className="flex flex-wrap items-center gap-16">{children}</div>
    </div>
  )
}

function IconButtonRow({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <p className="mb-12 text-label text-text-secondary">{title}</p>
      <div className="flex items-center gap-16">{children}</div>
    </div>
  )
}

function SliderControlsPlaybook() {
  const [dotIndex, setDotIndex] = useState(0)
  const [arrowIndex, setArrowIndex] = useState(1)
  const [combinedIndex, setCombinedIndex] = useState(2)

  return (
    <div className="grid gap-32 md:grid-cols-2">
      <div className="flex flex-col gap-12">
        <p className="text-label text-text-secondary">Dots</p>
        <SliderControls
          variant="dots"
          count={4}
          activeIndex={dotIndex}
          onDotClick={setDotIndex}
        />
      </div>

      <div className="flex flex-col gap-12">
        <p className="text-label text-text-secondary">Arrows</p>
        <SliderControls
          variant="arrows"
          onPrevious={() => setArrowIndex((index) => Math.max(0, index - 1))}
          onNext={() => setArrowIndex((index) => Math.min(2, index + 1))}
          disabledPrevious={arrowIndex === 0}
          disabledNext={arrowIndex === 2}
        />
      </div>

      <div className="flex flex-col gap-12 md:col-span-2">
        <p className="text-label text-text-secondary">Combined</p>
        <SliderControls
          variant="combined"
          count={4}
          activeIndex={combinedIndex}
          onDotClick={setCombinedIndex}
          onPrevious={() =>
            setCombinedIndex((index) => Math.max(0, index - 1))
          }
          onNext={() =>
            setCombinedIndex((index) => Math.min(3, index + 1))
          }
          disabledPrevious={combinedIndex === 0}
          disabledNext={combinedIndex === 3}
        />
      </div>
    </div>
  )
}

function DropdownListPlaybookDemo() {
  const [open, setOpen] = useState(false)
  const [selected, setSelected] = useState("v1")

  const items = [
    { label: "value 1", value: "v1" },
    { label: "value 2", value: "v2", disabled: true },
    { label: "value 3", value: "v3" },
  ]

  return (
    <div className="flex flex-col gap-24">
      <div className="flex flex-wrap items-center gap-16">
        <Button
          type="button"
          size="small"
          variant="stroke"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close list" : "Open list"}
        </Button>
        <p className="text-body-sm text-text-secondary">
          Selected value: <span className="text-text-primary">{selected}</span>
        </p>
      </div>

      <div className="relative min-h-200 rounded-md border border-border bg-surface-primary p-20">
        <DropdownList
          open={open}
          items={items}
          selectedValue={selected}
          onSelect={setSelected}
          onOpenChange={setOpen}
          drawerTitle="Choose an option"
        />
      </div>

      <p className="text-body-sm text-text-secondary">
        Includes a selected row, a disabled row, and a default row. Below the md
        breakpoint the same open state renders as a bottom drawer with dimmed
        overlay; resize the viewport or use device emulation to preview it.
      </p>
    </div>
  )
}

const playbookDropdownOptions = [
  { label: "Option A", value: "a" },
  { label: "Option B", value: "b", disabled: true },
  { label: "Option C", value: "c" },
]

function DropdownPlaybookDemos() {
  const [controlledValue, setControlledValue] = useState("c")

  return (
    <div className="grid max-w-600 gap-40">
      <div className="flex flex-col gap-12">
        <p className="text-label text-text-secondary">Default · placeholder</p>
        <Dropdown
          label="First Name"
          placeholder="Select value"
          options={playbookDropdownOptions}
          defaultValue=""
          drawerTitle="First Name"
        />
      </div>

      <div className="flex flex-col gap-12">
        <p className="text-label text-text-secondary">Selected value</p>
        <Dropdown
          label="First Name"
          placeholder="Select value"
          options={playbookDropdownOptions}
          value={controlledValue}
          onChange={setControlledValue}
          drawerTitle="First Name"
        />
      </div>

      <div className="flex flex-col gap-12">
        <p className="text-label text-text-secondary">Disabled</p>
        <Dropdown
          label="First Name"
          placeholder="Select value"
          options={playbookDropdownOptions}
          defaultValue="a"
          disabled
        />
      </div>

      <div className="flex flex-col gap-12">
        <p className="text-label text-text-secondary">Helper text</p>
        <Dropdown
          label="First Name"
          placeholder="Select value"
          options={playbookDropdownOptions}
          defaultValue=""
          helperText="Pick the option that best matches your profile."
          drawerTitle="First Name"
        />
      </div>

      <div className="flex flex-col gap-12">
        <p className="text-label text-text-secondary">Error</p>
        <Dropdown
          label="First Name"
          placeholder="Select value"
          options={playbookDropdownOptions}
          defaultValue=""
          error="Please choose an option to continue."
          drawerTitle="First Name"
        />
      </div>

      <p className="text-body-sm text-text-secondary">
        On viewports below md, opening any of these uses the same bottom drawer
        pattern as DropdownList (overlay, Escape, and tap outside to dismiss).
      </p>
    </div>
  )
}