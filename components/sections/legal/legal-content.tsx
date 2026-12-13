import { cn } from "@/lib/utils"

type LegalLink = {
  label: string
  href: string
}

type LegalGroup = {
  title: string
  paragraphs?: readonly string[]
  bullets?: readonly string[]
  afterBullets?: readonly string[]
  secondaryBullets?: readonly string[]
  links?: readonly LegalLink[]
}

type LegalSection = {
  title: string
  paragraphs: readonly string[]
  bullets?: readonly string[]
  afterBullets?: readonly string[]
  groups?: readonly LegalGroup[]
  links?: readonly LegalLink[]
  afterLinks?: readonly string[]
}

type LegalContentProps = {
  intro: readonly string[]
  sections: readonly LegalSection[]
  className?: string
}

export function LegalContent({ intro, sections, className }: LegalContentProps) {
  const linkClasses =
    "text-body-md text-text-primary underline underline-offset-4 transition-colors hover:text-brand-primary"

  return (
    <section className={cn("w-full px-20 py-48 md:px-60 md:py-60", className)}>
      <div className="flex w-full flex-col gap-40">
        <div className="flex flex-col gap-24">
          {intro.map((paragraph) => (
            <p key={paragraph} className="text-body-md font-light text-text-secondary">
              {paragraph}
            </p>
          ))}
        </div>

        {sections.map((section) => (
          <div key={section.title} className="flex flex-col gap-8">
            <h2 className="text-h3">{section.title}</h2>
            <div className="flex flex-col gap-24">
              {section.paragraphs.map((paragraph) => (
                <p
                  key={`${section.title}-${paragraph}`}
                  className="text-body-md font-light text-text-secondary"
                >
                  {paragraph}
                </p>
              ))}

              {section.bullets ? (
                <ul className="flex list-disc flex-col gap-8 pl-24 text-body-md text-text-secondary">
                  {section.bullets.map((bullet) => (
                    <li key={`${section.title}-${bullet}`}>{bullet}</li>
                  ))}
                </ul>
              ) : null}

              {section.afterBullets
                ? section.afterBullets.map((paragraph) => (
                    <p
                      key={`${section.title}-after-${paragraph}`}
                      className="text-body-md font-light text-text-secondary"
                    >
                      {paragraph}
                    </p>
                  ))
                : null}

              {section.groups
                ? section.groups.map((group) => (
                    <div key={`${section.title}-${group.title}`} className="flex flex-col gap-8">
                      <h3 className="text-body-md text-text-primary">{group.title}</h3>

                      <div className="flex flex-col gap-24">
                        {group.paragraphs
                          ? group.paragraphs.map((paragraph) => (
                              <p
                                key={`${section.title}-${group.title}-${paragraph}`}
                                className="text-body-md font-light text-text-secondary"
                              >
                                {paragraph}
                              </p>
                            ))
                          : null}

                        {group.bullets ? (
                          <ul className="flex list-disc flex-col gap-8 pl-24 text-body-md text-text-secondary">
                            {group.bullets.map((bullet) => (
                              <li key={`${section.title}-${group.title}-${bullet}`}>{bullet}</li>
                            ))}
                          </ul>
                        ) : null}

                        {group.afterBullets
                          ? group.afterBullets.map((paragraph) => (
                              <p
                                key={`${section.title}-${group.title}-after-${paragraph}`}
                                className="text-body-md font-light text-text-secondary"
                              >
                                {paragraph}
                              </p>
                            ))
                          : null}

                        {group.secondaryBullets ? (
                          <ul className="flex list-disc flex-col gap-8 pl-24 text-body-md text-text-secondary">
                            {group.secondaryBullets.map((bullet) => (
                              <li key={`${section.title}-${group.title}-secondary-${bullet}`}>
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        {group.links
                          ? group.links.map((link) => (
                              <a
                                key={`${section.title}-${group.title}-${link.href}`}
                                href={link.href}
                                className={linkClasses}
                              >
                                {link.label}
                              </a>
                            ))
                          : null}
                      </div>
                    </div>
                  ))
                : null}

              {section.links
                ? section.links.map((link) => (
                    <a key={`${section.title}-${link.href}`} href={link.href} className={linkClasses}>
                      {link.label}
                    </a>
                  ))
                : null}

              {section.afterLinks
                ? section.afterLinks.map((paragraph) => (
                    <p
                      key={`${section.title}-after-link-${paragraph}`}
                      className="text-body-md font-light text-text-secondary"
                    >
                      {paragraph}
                    </p>
                  ))
                : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
