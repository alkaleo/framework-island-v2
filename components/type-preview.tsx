"use client"

import { useEffect, useRef } from "react"

const fonts = ["Instrument Serif", "Newsreader", "Poppins"]

export default function TypePreview() {
  const selector = useRef<HTMLSelectElement>(null)
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1)
      const name = fonts.find(font => font.toLowerCase().replace(" ", "-") === hash)
      if (selector.current && name) selector.current.value = name
    }
    sync()
    window.addEventListener("hashchange", sync)
    return () => window.removeEventListener("hashchange", sync)
  }, [])

  return (
    <select
      ref={selector}
      id="type-preview"
      aria-label="Heading font"
      defaultValue={fonts[0]}
      className="fixed bottom-12 left-12 z-50 rounded-full border border-brand-primary bg-surface-primary px-12 py-8 text-body-sm text-brand-primary shadow-sm"
      onChange={event => {
        const slug = event.target.value.toLowerCase().replace(" ", "-")
        window.history.replaceState(window.history.state, "", "#" + slug)
      }}
    >
      {fonts.map(font => <option key={font} value={font}>{font}</option>)}
    </select>
  )
}
