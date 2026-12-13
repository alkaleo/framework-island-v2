export type ContactFormPayload = {
  firstName: string
  lastName: string
  email: string
  companyName?: string
  companyLink?: string
  partnershipType: string
  note: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0
}

export function parseContactPayload(
  body: unknown
): { ok: true; data: ContactFormPayload } | { ok: false; message: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, message: "Invalid request." }
  }

  const record = body as Record<string, unknown>
  const firstName = record.firstName
  const lastName = record.lastName
  const email = record.email
  const partnershipType = record.partnershipType

  if (!isNonEmptyString(firstName)) {
    return { ok: false, message: "First name is required." }
  }
  if (!isNonEmptyString(lastName)) {
    return { ok: false, message: "Last name is required." }
  }
  if (!isNonEmptyString(email)) {
    return { ok: false, message: "Email address is required." }
  }
  if (!EMAIL_PATTERN.test(email.trim())) {
    return { ok: false, message: "Enter a valid email address." }
  }
  if (!isNonEmptyString(partnershipType)) {
    return { ok: false, message: "Please select a partnership type." }
  }

  const note = record.note
  if (!isNonEmptyString(note)) {
    return { ok: false, message: "Note is required." }
  }

  const payload: ContactFormPayload = {
    firstName: firstName.trim(),
    lastName: lastName.trim(),
    email: email.trim(),
    partnershipType: partnershipType.trim(),
    note: (note as string).trim(),
  }

  if (isNonEmptyString(record.companyName)) {
    payload.companyName = record.companyName.trim()
  }
  if (isNonEmptyString(record.companyLink)) {
    payload.companyLink = record.companyLink.trim()
  }

  return { ok: true, data: payload }
}
