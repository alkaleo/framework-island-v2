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

export function CompanyTeam({ className }: CompanyTeamProps) {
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
          className="flex flex-col gap-20 md:grid md:grid-cols-3 md:gap-32"
        >
          {teamMembers.map((member) => (
            <div key={member.name} className="min-w-0">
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
