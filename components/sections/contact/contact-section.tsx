import { cn } from "@/lib/utils"

import { ContactForm } from "./contact-form"

type ContactSectionProps = {
  className?: string
}

export function ContactSection({ className }: ContactSectionProps) {
  return (
    <section className={cn("w-full px-20 py-48 md:px-60 md:py-120", className)}>
      <div className="grid gap-32 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-h2 text-balance">Tell us what you have in mind.</h2>
          <p className="mt-16 text-body-lg text-pretty text-text-secondary">A few details about you and the problem are enough to start a conversation.</p>
        </div>
        <ContactForm className="lg:col-span-7" />
      </div>
    </section>
  )
}
