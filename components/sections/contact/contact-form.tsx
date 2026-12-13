"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Dropdown, type DropdownOption } from "@/components/ui/dropdown"
import { TextField } from "@/components/ui/text-field"
import { measureChatGptLead } from "@/lib/chatgpt-pixel"
import { cn } from "@/lib/utils"
import type { ContactFormPayload } from "@/lib/contact"

export type { ContactFormPayload } from "@/lib/contact"

const PARTNERSHIP_OPTIONS: DropdownOption[] = [
  { label: "Build something new", value: "Build something new" },
  {
    label: "Help me existing company scale",
    value: "Help me existing company scale",
  },
  {
    label: "I'd like to invest in your portfolio",
    value: "I'd like to invest in your portfolio",
  },
]

type FieldErrors = {
  firstName?: string
  lastName?: string
  email?: string
  partnershipType?: string
  note?: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type ContactFormProps = {
  className?: string
  ctaLocation?: string
}

export function ContactForm({
  className,
  ctaLocation = "contact_page_form",
}: ContactFormProps) {
  const [firstName, setFirstName] = React.useState("")
  const [lastName, setLastName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [companyName, setCompanyName] = React.useState("")
  const [companyLink, setCompanyLink] = React.useState("")
  const [partnershipType, setPartnershipType] = React.useState("")
  const [note, setNote] = React.useState("")
  const [errors, setErrors] = React.useState<FieldErrors>({})
  const [isSubmitting, setIsSubmitting] = React.useState(false)
  const [submitSuccess, setSubmitSuccess] = React.useState(false)
  const [submitError, setSubmitError] = React.useState<string | null>(null)

  const validate = (): boolean => {
    const next: FieldErrors = {}

    const trimmedFirst = firstName.trim()
    const trimmedLast = lastName.trim()
    const trimmedEmail = email.trim()

    if (!trimmedFirst) {
      next.firstName = "First name is required."
    }
    if (!trimmedLast) {
      next.lastName = "Last name is required."
    }
    if (!trimmedEmail) {
      next.email = "Email address is required."
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      next.email = "Enter a valid email address."
    }
    if (!partnershipType.trim()) {
      next.partnershipType = "Please select a partnership type."
    }
    if (!note.trim()) {
      next.note = "Note is required."
    }

    setErrors(next)
    return Object.keys(next).length === 0
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitSuccess(false)
    setSubmitError(null)

    if (!validate()) {
      return
    }

    const trimmedFirst = firstName.trim()
    const trimmedLast = lastName.trim()
    const trimmedEmail = email.trim()
    const trimmedCompany = companyName.trim()
    const trimmedLink = companyLink.trim()

    const payload: ContactFormPayload = {
      firstName: trimmedFirst,
      lastName: trimmedLast,
      email: trimmedEmail,
      partnershipType: partnershipType.trim(),
      note: note.trim(),
    }

    if (trimmedCompany) {
      payload.companyName = trimmedCompany
    }
    if (trimmedLink) {
      payload.companyLink = trimmedLink
    }

    setIsSubmitting(true)

    try {
      const portalId = process.env.NEXT_PUBLIC_HUBSPOT_PORTAL_ID
      const formId = process.env.NEXT_PUBLIC_HUBSPOT_FORM_ID

      if (!portalId || !formId) {
        console.log("[contact] HubSpot env vars not set, skipping submission:", payload)
        measureChatGptLead()
        setSubmitSuccess(true)
        setFirstName("")
        setLastName("")
        setEmail("")
        setCompanyName("")
        setCompanyLink("")
        setPartnershipType("")
        setNote("")
        setErrors({})
        return
      }

      const fields: { name: string; value: string; objectTypeId?: string }[] = [
        { name: "email", value: payload.email },
        { name: "firstname", value: payload.firstName },
        { name: "lastname", value: payload.lastName },
        { name: "contact_note", value: payload.note },
      ]

      if (payload.companyName) {
        fields.push({ name: "company", value: payload.companyName })
      }
      if (payload.partnershipType) {
        fields.push({ name: "contact_reason", value: payload.partnershipType })
      }
      if (payload.companyLink) {
        fields.push({ name: "domain", objectTypeId: "0-2", value: payload.companyLink })
      }

      const response = await fetch(
        `https://api.hsforms.com/submissions/v3/integration/submit/${portalId}/${formId}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fields,
            context: {
              pageUri: window.location.href,
              pageName: "Contact",
            },
          }),
        }
      )

      const responseBody = await response.text()

      if (!response.ok) {
        console.error(`[contact] HubSpot submission failed (${response.status}):`, responseBody)
        setSubmitError("Something went wrong. Please try again.")
        return
      }

      // HubSpot can return 200 OK while rejecting individual fields (e.g. a
      // field name that isn't actually added to this form's field list), so
      // a 2xx status alone doesn't guarantee every field was saved.
      try {
        const parsed = JSON.parse(responseBody) as { errors?: unknown[] }
        if (Array.isArray(parsed.errors) && parsed.errors.length > 0) {
          console.warn(
            "[contact] HubSpot accepted the submission but rejected some fields:",
            parsed.errors
          )
        }
      } catch {
        // Response wasn't JSON — nothing to inspect.
      }

      setSubmitSuccess(true)
      measureChatGptLead()
      setFirstName("")
      setLastName("")
      setEmail("")
      setCompanyName("")
      setCompanyLink("")
      setPartnershipType("")
      setNote("")
      setErrors({})
    } catch {
      setSubmitError("Something went wrong. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className={cn("flex w-full flex-col", className)}>
      <form
        className="flex w-full flex-col gap-16 md:gap-20"
        onSubmit={handleSubmit}
        noValidate
      >
        <div className="grid gap-32 md:grid-cols-2 md:gap-40">
          <TextField
            label="First Name"
            name="firstName"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            required
            error={Boolean(errors.firstName)}
            helperText={errors.firstName}
            autoComplete="given-name"
          />
          <TextField
            label="Last Name"
            name="lastName"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            required
            error={Boolean(errors.lastName)}
            helperText={errors.lastName}
            autoComplete="family-name"
          />
        </div>

        <TextField
          label="Email Address"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          error={Boolean(errors.email)}
          helperText={errors.email}
          autoComplete="email"
        />

        <TextField
          label="Company Name"
          name="companyName"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          autoComplete="organization"
        />

        <TextField
          label="Company Link"
          name="companyLink"
          type="url"
          placeholder="https://"
          value={companyLink}
          onChange={(e) => setCompanyLink(e.target.value)}
          autoComplete="url"
        />

        <Dropdown
          label="What type of partnership are you seeking *"
          placeholder="Select an option"
          options={PARTNERSHIP_OPTIONS}
          value={partnershipType}
          onChange={setPartnershipType}
          error={errors.partnershipType}
          drawerTitle="Partnership type"
        />

        <div className="flex flex-col gap-12">
          <label
            htmlFor="contact-note"
            className="text-body-md text-text-secondary"
          >
            Note
            <span className="text-brand-secondary" aria-hidden={true}>
              {" "}
              *
            </span>
          </label>
          <div
            className={cn(
              "flex w-full border border-solid bg-surface-secondary px-16 py-12 transition-colors rounded-xxs",
              errors.note
                ? "border-brand-secondary hover:border-text-primary focus-within:border-text-primary"
                : "border-border hover:border-text-primary focus-within:border-text-primary"
            )}
          >
            <textarea
              id="contact-note"
              name="note"
              required
              rows={5}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              aria-invalid={errors.note ? true : undefined}
              aria-describedby={errors.note ? "contact-note-error" : undefined}
              className="min-h-[120px] min-w-0 flex-1 resize-y border-0 bg-transparent text-body-md text-text-primary outline-none placeholder:text-text-secondary"
              placeholder="Tell us about your project or idea…"
            />
          </div>
          {errors.note ? (
            <p
              id="contact-note-error"
              className="text-body-sm text-brand-secondary"
            >
              {errors.note}
            </p>
          ) : null}
        </div>

        {submitSuccess ? (
          <p className="text-body-md text-brand-primary" role="status">
            Thank you! Your message has been sent. We&apos;ll be in touch soon.
          </p>
        ) : null}

        {submitError ? (
          <p className="text-body-sm text-brand-secondary" role="alert">
            {submitError}
          </p>
        ) : null}

        <div>
          <Button
            type="submit"
            size="large"
            variant="fill"
            disabled={isSubmitting}
            ctaName="contact"
            ctaLocation={ctaLocation}
          >
            {isSubmitting ? "Sending…" : "Lets build momentum!"}
          </Button>
        </div>
      </form>
    </section>
  )
}
