# Content Management Guide

Practical reference for adding **Principles**, **Blog article cards**, and **Template cards** to the Framework Island site (`fi-website-new2026`).

All three card types render through `components/cards/content-card.tsx`. Content lives in section data files — not inside `ContentCard` itself.

---

## 1. Adding a Principle

### Where principles are defined

**File:** `components/sections/company/principles.tsx`

**Rendered on:** `app/company/page.tsx` → `<CompanyPrinciples />`

Principles are **not** in a separate data file today. They are defined in `principles.tsx` and passed into `ContentCard` inside a `Ticker`.

### Current data shape

Today the list is generated with placeholders:

```ts
const principles = Array.from({ length: 20 }, (_, index) => ({
  number: index + 1,
  title: PLACEHOLDER_TITLE,
  description: PLACEHOLDER_DESCRIPTION,
}))
```

To add real principles, replace that with an explicit array:

```ts
const principles = [
  {
    number: 1,
    title: "Embrace Change",
    description: "Short principle description here.",
    // optional:
    // illustrationSrc: "/images/principles/principle-01.webp",
    // illustrationAlt: "Illustration for Embrace Change",
  },
  // ...
] as const
```

### Fields

| Field | Required | Used by `ContentCard` | Notes |
| --- | --- | --- | --- |
| `number` | Yes | `number` | Shown on the card. Used as React `key` — must be **unique**. |
| `title` | Yes | `title` | Card heading (`text-body-lg`). |
| `description` | Yes | `description` | Body copy; wraps inside fixed 320px card width. |
| `illustrationSrc` | No | `illustrationSrc` | Optional hover illustration. **Supported by `ContentCard` but not passed from `principles.tsx` today** — wire it in the `.map()` when you use it (see below). |
| `illustrationAlt` | No | `illustrationAlt` | Alt text for illustration; defaults to `""` if omitted. |

### Numbering

- `number` is display-only (large numeral on the card).
- `key={principle.number}` in the map — keep numbers unique and sequential unless you have a reason not to.
- Adding principle **21** means `number: 21` and a new array entry (or extend `Array.from` length — explicit array is clearer).

### Illustrations

- **Component support:** `ContentCard` `variant="principle"` shows the number by default; on hover, if `illustrationSrc` is set, the number fades out and the image fades in (`object-contain object-left`, slot height `h-52`).
- **Suggested path:** `public/images/principles/principle-{number}.webp` → reference as `/images/principles/principle-21.webp`
- **Format:** `.webp` preferred (project standard). No `principles/` folder exists in `public/images/` yet — create it when adding assets.

### Wire optional illustration in the section

Update the map in `principles.tsx`:

```tsx
{principles.map((principle) => (
  <ContentCard
    key={principle.number}
    variant="principle"
    number={principle.number}
    title={principle.title}
    description={principle.description}
    illustrationSrc={principle.illustrationSrc}
    illustrationAlt={principle.illustrationAlt}
  />
))}
```

### Ticker settings (do not change when only adding content)

```tsx
<Ticker
  duration="140s"
  mobileDuration="180s"
  className="-mx-20 md:-mx-60"
  trackClassName="px-20 md:px-60"
>
```

### Copy-paste example (new principle)

```ts
{
  number: 21,
  title: "Build Once, Improve Forever",
  description: "Short principle description here.",
  illustrationSrc: "/images/principles/principle-21.webp",
  illustrationAlt: "Illustration for Build Once, Improve Forever",
}
```

---

## 2. Adding a Blog Article

### Where blog cards are defined

**Primary file:** `components/sections/resources/resources-page-data.ts`

- Export: `resourcesBlogItems`
- Type: `ResourcesBlogItem`

**Rendered on:** `app/resources/page.tsx` → `<ResourcesTabs />` → blog tab grid in `components/sections/resources/resources-tabs.tsx`

Each card is wrapped in `<Link href={item.href}>` and uses:

```tsx
<ContentCard variant="blog" ... />
```

### Detail pages (required for working links)

Card `href` values point to `/resources/blog/[slug]`.

**Detail registry:** `components/sections/resources/resource-detail-data.ts`

- `blogBySlug` — must contain an entry for every `slug` in `resourcesBlogItems`, or the detail route returns **404**.
- Today: `stop-switching-tools` is defined manually; `notes-from-the-studio-1` … `5` are generated in a loop.
- `getAllBlogSlugs()` reads from `resourcesBlogItems` (used by `app/resources/blog/[slug]/page.tsx` for static generation).

**When adding a new article**, update **both**:

1. `resourcesBlogItems` in `resources-page-data.ts`
2. `blogBySlug` in `resource-detail-data.ts` (add a `ResourceDetailModel` entry)

### `ResourcesBlogItem` fields

| Field | Required | `ContentCard` prop | Notes |
| --- | --- | --- | --- |
| `slug` | Yes | — | URL segment; must match detail `slug`. Unique. |
| `href` | Yes | — | Usually `/resources/blog/{slug}` |
| `imageSrc` | Yes | `imageSrc` | Cover image path under `public/` |
| `imageAlt` | Yes | `imageAlt` | Meaningful description (not empty for real content) |
| `date` | Yes | `date` | Shown in `<time>`; free-form string (e.g. `"May 20, 2026"`) |
| `author` | Yes | `author` | Byline string |
| `title` | Yes | `title` | Card title |
| `description` | Yes | `description` | **Clamped to 2 lines** on the card (`line-clamp-2`) |

### Blog card image behavior

From `content-card.tsx` (`variant="blog"`):

- Image area: `h-160` mobile, `md:h-200` desktop, full card width, `object-cover`
- `sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"`

**Practical guidance:** use a wide cover image (landscape). Full-width card in a 4-column grid on large screens — roughly **16:9** or similar works well. Current placeholders use `/images/image-placeholder.png`.

**Suggested path:** `public/images/blog/{slug}.webp` → `/images/blog/article-name.webp`

### `ResourceDetailModel` (detail page)

**File:** `components/sections/resources/resource-detail-data.ts`  
**Type:** `components/sections/resources/resource-detail-types.ts`

Example for a new slug:

```ts
const myNewArticle: ResourceDetailModel = {
  kind: "blog",
  slug: "my-new-article",
  heroTitle: "My new article title.",
  heroImageSrc: "/images/blog/my-new-article.webp",
  heroImageAlt: "Cover for my new article",
  breadcrumbSegmentLabel: "blog",
  breadcrumbSegmentHref: "/resources#blog",
  publishedLine: "May 20, 2026",
  author: "Framework Island",
}

// Add to blogBySlug:
const blogBySlug: Record<string, ResourceDetailModel> = {
  "stop-switching-tools": stopSwitchingTools,
  "my-new-article": myNewArticle,
  // ...
}
```

Detail body copy is still placeholder content in `resource-detail-content.tsx` — changing card/listing data does not change the article body until that file (or a future CMS) is updated.

### Related articles

`related-resources.tsx` uses `RelatedArticleCardModel` (same card fields as blog, no `slug`). Populated via `getRelatedArticlesForSlug()` from other items in `resourcesBlogItems`.

### Copy-paste example (blog card + listing)

**`resources-page-data.ts`:**

```ts
{
  slug: "design-tokens-in-practice",
  href: "/resources/blog/design-tokens-in-practice",
  imageSrc: "/images/blog/design-tokens-in-practice.webp",
  imageAlt: "Abstract illustration for design tokens article",
  date: "May 2026",
  author: "Framework Island",
  title: "Design tokens in practice",
  description: "How we map Figma spacing and radius into globals and Tailwind utilities.",
}
```

**`resource-detail-data.ts`:** add matching `blogBySlug` entry with the same `slug` and aligned `heroTitle` / `heroImageSrc` / `publishedLine` / `author`.

---

## 3. Adding a Template

### Where templates are defined

**Primary file:** `components/sections/resources/resources-page-data.ts`

- Export: `resourcesTemplateItems`
- Type: `ResourcesTemplateItem`

**Rendered on:** `components/sections/resources/resources-tabs.tsx` (templates tab)

### `iconSrc` vs `imageSrc`

- **Production data** uses `iconSrc` only (`ResourcesTemplateItem`).
- **`ContentCard` `variant="template"`** accepts **either**:
  - `iconSrc` (used in Resources today), or
  - `imageSrc` (not used in `resources-page-data.ts` today)
- Do not pass both; types require one or the other.

Resources tab usage:

```tsx
<ContentCard
  variant="template"
  iconSrc={item.iconSrc}
  imageAlt={item.imageAlt}
  category={item.category}
  title={item.title}
  description={item.description}
/>
```

### `ResourcesTemplateItem` fields

| Field | Required | `ContentCard` prop | Notes |
| --- | --- | --- | --- |
| `slug` | Yes | — | Unique; matches detail route |
| `href` | Yes | — | Usually `/resources/templates/{slug}` |
| `iconSrc` | Yes | `iconSrc` | Thumbnail; rendered **80×80**, `object-contain` |
| `imageAlt` | Yes | `imageAlt` | Required by types; placeholders often use `""` |
| `category` | Yes | `category` | Label (`text-label text-brand-primary`) |
| `title` | Yes | `title` | Card title |
| `description` | Yes | `description` | Not line-clamped on template cards |

### Current generation pattern

Templates are built from a `templateIcons` array (6 items) mapped to `starter-layout-1` … `starter-layout-6`. To add a custom template, add an explicit object to `resourcesTemplateItems` (or extend the source array and adjust the mapper).

### Detail pages

**File:** `components/sections/resources/resource-detail-data.ts`

- `templateBySlug` is built in a loop for `starter-layout-1` … `starter-layout-6` (hardcoded `n <= 6`).
- If you add a **7th** template with a new `slug`, you must also add a `ResourceDetailModel` entry to `templateBySlug` (do not rely on the loop alone).
- `getAllTemplateSlugs()` uses `resourcesTemplateItems.map((item) => item.slug)`.

**Route:** `app/resources/templates/[slug]/page.tsx`

### Template images

- **Card icon:** square-friendly assets work best (80×80 display).
- **Current examples:** `/images/illustration-1.webp`, `illustration-2.webp`, `illustration-3.webp`
- **Suggested path:** `public/images/templates/{slug}.webp` → `/images/templates/template-name.webp`

### Copy-paste example (template card)

```ts
{
  slug: "quarterly-review",
  href: "/resources/templates/quarterly-review",
  iconSrc: "/images/templates/quarterly-review.webp",
  imageAlt: "Quarterly review template icon",
  category: "Strategy",
  title: "Quarterly review",
  description: "A starting layout for internal reviews and venture updates.",
}
```

Add a matching entry in `templateBySlug` in `resource-detail-data.ts` for the detail page.

### Alternative: `imageSrc` on `ContentCard` only (playbook / demos)

Playbook uses `imageSrc` instead of `iconSrc` for the same variant — valid for component previews, not the Resources data type:

```tsx
<ContentCard
  variant="template"
  imageSrc="/images/illustration-2.webp"
  imageAlt="Template thumbnail illustration"
  category="Templates"
  title="Quarterly review"
  description="A starting layout for internal reviews and venture updates."
/>
```

---

## 4. Image Naming Rules

### Location

All static assets: **`fi-website-new2026/public/images/`**

Reference in code as **`/images/...`** (no `public` prefix).

### Format

- **Preferred:** `.webp` for photos and illustrations.
- **Also in repo:** `.svg` (heroes, placeholders, ventures), `.png` (e.g. `image-placeholder.png` for blog placeholders).

### Path patterns in use today

| Content | Example path |
| --- | --- |
| Heroes | `/images/hero-company.webp`, `/images/hero-resources.webp` |
| Illustrations (templates / demos) | `/images/illustration-1.webp` |
| Blog placeholders | `/images/image-placeholder.png` |
| Company culture | `/images/company-culture.webp` |
| Ventures | `/images/ventures/{slug}/{slug}-1.webp` |
| Principles (recommended) | `/images/principles/principle-21.webp` |
| Blog covers (recommended) | `/images/blog/{slug}.webp` |
| Template icons (recommended) | `/images/templates/{slug}.webp` |

### Naming

- Use **descriptive, kebab-case** names tied to content (`design-tokens-in-practice.webp`, not `img1.webp`).
- Match **slug** or **number** where possible for predictable paths.
- Verify the file exists under `public/images/` before committing paths.

---

## 5. Rules for Cursor When Adding Content

- Do **not** modify `components/ui/content-card.tsx` unless the design or variant API must change.
- Add new items only in the correct **data array / file** (see sections above).
- Use existing field names **exactly** (`iconSrc` vs `imageSrc`, `slug`, `href`, etc.).
- Use `next/image` only when building **new** visual components — cards already use it internally.
- Do **not** hardcode colors, spacing, radius, or typography — use design tokens (`AGENT.md`, `design-system.md`).
- Do **not** change desktop/mobile layout, `Ticker` durations, or section wrappers when only adding content.
- Keep blog `description` short — card uses **`line-clamp-2`** (two lines).
- Keep principle `description` concise — card is **320px** wide with wrapping body text.
- Ensure **`slug`** / **`number`** / **`href`** are unique; avoid duplicate React `key`s.
- For blog/templates, update **listing data** and **detail registry** (`resource-detail-data.ts`) so links do not 404.
- Confirm image paths exist under `public/images/`.
- Do not edit unrelated pages (`playbook`, homepage sections, etc.) unless asked.

---

## 6. Prompt Template for Future Use

```text
Follow AGENT.md and design-system.md strictly.

Add a new [principle / blog article / template] using the existing content system.

Use the documentation in `docs/content-management.md`.

Content:
- Title:
- Description:
- Category: (templates only)
- Date: (blog only)
- Author: (blog only)
- Slug:
- Image path:
- Image alt:

For blog/template: also add the detail entry in `components/sections/resources/resource-detail-data.ts` so `/resources/blog/[slug]` or `/resources/templates/[slug]` does not 404.

For principles: edit `components/sections/company/principles.tsx` only (and add images under `public/images/principles/` if using illustrations).

Do not modify layout/components. Only update the correct data file/array and ensure the item renders correctly.
```
