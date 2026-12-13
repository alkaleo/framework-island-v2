import { PlatformInfoCard } from "@/components/cards/platform-info-card"
import { cn } from "@/lib/utils"

type RoleDescription = {
  title: "Founders" | "Operators" | "Investors"
  variant: "description"
  description: string
  imageSrc: string
}

const roles: RoleDescription[] = [
  {
    title: "Founders",
    variant: "description",
    description:
      "Build alongside an experienced team with proven systems and infrastructure",
    imageSrc: "/images/illustrations/founders.webp",
  },
  {
    title: "Operators",
    variant: "description",
    description:
      "Modernize operations with AI-native workflows, automation, and custom software",
    imageSrc: "/images/illustrations/operators.webp",
  },
  {
    title: "Investors",
    variant: "description",
    description:
      "Support the development of ambitious companies built for the future",
    imageSrc: "/images/illustrations/investors.webp",
  },
]

type RolesProps = {
  className?: string
}

export function Roles({ className }: RolesProps) {
  return (
    <section className={cn("w-full", className)}>
      <div className="flex flex-col gap-32 rounded-md bg-surface-secondary px-20 py-48 md:gap-40 md:rounded-lg md:p-60">
        <div className="flex flex-col gap-20 md:gap-24">
          <p className="text-body-md text-brand-primary">Who We Work With</p>

          <div className="flex flex-col gap-8">
            <h2 className="text-h2">Built for builders</h2>
            <p className="text-body-lg text-text-secondary">
              Whether you&apos;re launching something new, modernizing an existing
              organization, or looking to back the next generation of companies,
              we&apos;d love to connect
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-24 md:gap-32">
          {roles.map((role) => (
            <PlatformInfoCard
              key={role.title}
              className="w-full md:basis-[calc(50%-16px)] xl:basis-[calc(33.333%-22px)]"
              variant={role.variant}
              title={role.title}
              description={role.description}
              imageSrc={role.imageSrc}
              imageAlt=""
            />
          ))}
        </div>
      </div>
    </section>
  )
}
