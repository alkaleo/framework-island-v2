"use client"

import { useEffect, type ReactNode } from "react"

// A template mounts once per navigation. Content stays visible without JavaScript.
export default function Template({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const sections = document.querySelectorAll<HTMLElement>("main section:not(section section), main footer")
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue
        observer.unobserve(target)
        if (!target.matches(":focus-within, :target")) target.setAttribute("data-section-enter", "")
      }
    })

    // Never replay the hero, visible content or sections above a restored scroll position.
    sections.forEach(section => {
      if (!section.querySelector("h1") && section.getBoundingClientRect().top >= window.innerHeight) {
        observer.observe(section)
      }
    })

    return () => {
      observer.disconnect()
      sections.forEach(section => section.removeAttribute("data-section-enter"))
    }
  }, [])

  return children
}
