import { cn } from "@/lib/utils"

import { ContactForm } from "./contact-form"

type ContactSectionProps = {
  className?: string
}

export function ContactSection({ className }: ContactSectionProps) {
  return (
    <section className={cn("w-full px-20 py-48 md:px-60 md:py-120", className)}>
      <ContactForm />
    </section>
  )
}