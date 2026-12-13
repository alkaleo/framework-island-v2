declare global {
  interface Window {
    oaiq?: (...args: unknown[]) => void
  }
}

export function measureChatGptPageView(pathname: string, title?: string) {
  if (typeof window === "undefined" || typeof window.oaiq !== "function") {
    return
  }

  window.oaiq("measure", "page_viewed", {
    type: "contents",
    contents: [
      {
        id: pathname || "/",
        name: title || document.title,
        content_type: "page",
      },
    ],
  })
}

export function measureChatGptLead() {
  if (typeof window === "undefined" || typeof window.oaiq !== "function") {
    return
  }

  window.oaiq("measure", "lead_created", {
    type: "customer_action",
  })
}
