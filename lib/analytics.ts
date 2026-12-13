declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[]
  }
}

/**
 * Pushes a standardized cta_click event onto the existing GTM dataLayer.
 * Safe to call even if GTM hasn't loaded yet (or isn't present at all) —
 * it just creates/queues onto window.dataLayer either way.
 */
export function trackCtaClick(ctaName: string, ctaLocation: string) {
  if (typeof window === "undefined") {
    return
  }

  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: "cta_click",
    cta_name: ctaName,
    cta_location: ctaLocation,
  })
}
