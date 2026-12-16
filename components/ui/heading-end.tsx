export function HeadingEnd({ text }: { text: string }) {
  const clean = text.trimEnd().replace(/\.$/, "")
  const start = clean.search(/\S+$/)
  if (start < 0) return null

  return (
    <>
      {clean.slice(0, start)}
      <span className="whitespace-nowrap">{clean.slice(start)}<span className="text-brand-secondary">.</span></span>
    </>
  )
}
