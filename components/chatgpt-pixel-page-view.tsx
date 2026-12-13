"use client"

import { usePathname, useSearchParams } from "next/navigation"
import { Suspense, useEffect, useRef } from "react"

import { measureChatGptPageView } from "@/lib/chatgpt-pixel"

function Tracker() {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const isFirstLoad = useRef(true)

  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false
      return
    }

    measureChatGptPageView(pathname)
  }, [pathname, searchParams])

  return null
}

export function ChatGptPixelPageView() {
  return (
    <Suspense fallback={null}>
      <Tracker />
    </Suspense>
  )
}
