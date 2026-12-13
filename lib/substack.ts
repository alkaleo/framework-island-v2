export type FilterFmPost = {
  slug: string
  href: string
  imageSrc: string
  imageAlt: string
  date: string
  author: string
  title: string
  description: string
}

export const FILTERFM_SITE_URL = "https://filterfm.substack.com/"

const FILTERFM_FEED_URL = "https://filterfm.substack.com/feed"
const FALLBACK_IMAGE = "/images/image-placeholder.png"
const FETCH_TIMEOUT_MS = 10_000

export async function getFilterFmPosts(): Promise<FilterFmPost[]> {
  try {
    const xml = await fetchFilterFmFeed()
    return parseFilterFmFeed(xml)
  } catch (error) {
    console.error("Failed to load FilterFM feed:", error)
    return []
  }
}

async function fetchFilterFmFeed(): Promise<string> {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT_MS)

  try {
    const response = await fetch(FILTERFM_FEED_URL, {
      signal: controller.signal,
      headers: {
        Accept: "application/rss+xml, application/xml, text/xml;q=0.9, */*;q=0.8",
        "User-Agent":
          "FrameworkIsland/1.0 (+https://www.frameworkisland.com)",
      },
    })

    if (!response.ok) {
      throw new Error(`FilterFM feed responded with ${response.status}`)
    }

    return await response.text()
  } finally {
    clearTimeout(timeout)
  }
}

export function parseFilterFmFeed(xml: string): FilterFmPost[] {
  const posts: FilterFmPost[] = []
  const itemPattern = /<item\b[^>]*>([\s\S]*?)<\/item>/gi

  for (const match of xml.matchAll(itemPattern)) {
    const item = match[1]
    const title = cleanText(innerTag(item, "title"))
    const href = cleanText(innerTag(item, "link"))

    if (!title || !href || !isHttpUrl(href)) {
      continue
    }

    const description =
      cleanText(innerTag(item, "description")) ||
      excerptFromHtml(innerTag(item, "content:encoded"))
    const author = cleanText(innerTag(item, "dc:creator")) || "FilterFM"
    const date = formatPubDate(innerTag(item, "pubDate"))
    const imageSrc = enclosureImage(item) || FALLBACK_IMAGE

    posts.push({
      slug: slugFromHref(href),
      href,
      imageSrc,
      imageAlt: `Cover for ${title}`,
      date,
      author,
      title,
      description,
    })
  }

  return posts
}

function innerTag(xml: string, tag: string): string {
  const escapedTag = tag.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
  const match = xml.match(
    new RegExp(`<${escapedTag}(?:\\s[^>]*)?>([\\s\\S]*?)</${escapedTag}>`, "i")
  )
  return unwrapCdata(match?.[1] ?? "")
}

function unwrapCdata(value: string): string {
  const trimmed = value.trim()
  const cdata = trimmed.match(/^<!\[CDATA\[([\s\S]*?)\]\]>$/i)
  return cdata ? cdata[1] : trimmed
}

function enclosureImage(item: string): string | null {
  const match = item.match(/<enclosure\b([^>]*)>/i)
  if (!match) return null

  const attrs = match[1]
  const type = attrValue(attrs, "type")
  const url = attrValue(attrs, "url")

  if (!url || !isHttpUrl(url)) return null
  if (type && !type.toLowerCase().startsWith("image/")) return null

  return url
}

function attrValue(attrs: string, name: string): string | null {
  const match = attrs.match(
    new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)')`, "i")
  )
  return match?.[2] ?? match?.[3] ?? null
}

function excerptFromHtml(html: string): string {
  return cleanText(html)
}

function cleanText(value: string): string {
  return decodeEntities(value.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim()
}

function decodeEntities(value: string): string {
  return value
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex: string) => {
      const codePoint = Number.parseInt(hex, 16)
      return Number.isNaN(codePoint) ? "" : String.fromCodePoint(codePoint)
    })
    .replace(/&#(\d+);/g, (_, digits: string) => {
      const codePoint = Number.parseInt(digits, 10)
      return Number.isNaN(codePoint) ? "" : String.fromCodePoint(codePoint)
    })
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
}

function formatPubDate(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return cleanText(value)

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  })
}

function slugFromHref(href: string): string {
  try {
    const path = new URL(href).pathname.split("/").filter(Boolean)
    return path[path.length - 1] || href
  } catch {
    return href
  }
}

function isHttpUrl(value: string): boolean {
  try {
    const protocol = new URL(value).protocol
    return protocol === "http:" || protocol === "https:"
  } catch {
    return false
  }
}
