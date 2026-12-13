# Design System

This document defines the rules and conventions for building components and pages.

Always follow this flow:

CSS tokens in `app/globals.css`  
→ Tailwind utility classes  
→ UI components and pages  

Do not hardcode values in components.

---

# Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS v4
- Tokens defined in `app/globals.css` via `@theme {}`
- Global font: Lexend
- Utility class merging: `cn()` from `@/lib/utils`

---

# Source of Truth

`app/globals.css` is the source of truth for:

- colors
- typography utilities
- spacing
- radius
- shadows
- container sizes
- custom animation utilities

If a value is not defined in `app/globals.css`, do not invent it in components.

---

# Colors

Use only token-based Tailwind classes.

| Token | Tailwind class | Value | Usage |
|---|---|---:|---|
| `--color-text-primary` | `text-text-primary` / `bg-text-primary` | `#151413` | Main text, dark buttons |
| `--color-text-secondary` | `text-text-secondary` / `bg-text-secondary` | `#575757` | Secondary text, captions |
| `--color-surface-primary` | `bg-surface-primary` / `text-surface-primary` | `#ffffff` | Page background, text on dark surfaces |
| `--color-surface-secondary` | `bg-surface-secondary` / `text-surface-secondary` | `#faf9f4` | Subtle sections, cards |
| `--color-brand-primary` | `bg-brand-primary` / `text-brand-primary` | `#006875` | Main brand color |
| `--color-brand-secondary` | `bg-brand-secondary` / `text-brand-secondary` | `#e95900` | Accent, hover states |
| `--color-border` | `border-border` / `bg-border` / `text-border` | `#d5d3cb` | Borders, dividers, muted reveal text |

---

# Typography

Use only these typography utility classes.

Never use raw Tailwind font-size utilities like `text-xl`, `text-2xl`, `text-base`, etc.

| Class | Mobile | Desktop | Weight | Usage |
|---|---:|---:|---:|---|
| `.text-display` | `40px / 48px` | `64px / 80px` | `300` | Hero headlines |
| `.text-h1` | `36px / 44px` | `56px / 64px` | `300` | Page titles |
| `.text-h2` | `32px / 40px` | `40px / 52px` | `300` | Section titles |
| `.text-h3` | `24px / 32px` | `28px / 36px` | `300` | Sub-section titles |
| `.text-h4` | `20px / 28px` | `24px / 32px` | `300` | Card titles |
| `.text-body-lg` | `18px / 28px` | same | `300` | Intro paragraphs |
| `.text-body-md` | `16px / 28px` | same | `300` | Default body text |
| `.text-body-sm` | `14px / 24px` | same | `300` | Secondary text |
| `.text-label` | `12px / 16px` | same | `400` | Tags, badges, labels |

---

# Spacing / Size Tokens

Use Tailwind token classes generated from `app/globals.css`.

Examples:

- `p-24`
- `px-32`
- `gap-16`
- `mt-48`
- `h-120`
- `w-320`
- `max-w-720`

## Base spacing

| Token | Tailwind examples | Value |
|---|---|---:|
| `--spacing-2` | `p-2`, `gap-2`, `translate-y-2` | `2px` |
| `--spacing-4` | `p-4`, `gap-4`, `translate-y-4` | `4px` |
| `--spacing-8` | `p-8`, `gap-8`, `h-8`, `w-8` | `8px` |
| `--spacing-12` | `p-12`, `gap-12`, `h-12`, `w-12` | `12px` |
| `--spacing-16` | `p-16`, `gap-16`, `h-16`, `w-16` | `16px` |
| `--spacing-20` | `p-20`, `gap-20`, `h-20`, `w-20` | `20px` |
| `--spacing-24` | `p-24`, `gap-24`, `h-24`, `w-24` | `24px` |
| `--spacing-28` | `p-28`, `gap-28`, `h-28`, `w-28` | `28px` |
| `--spacing-32` | `p-32`, `gap-32`, `h-32`, `w-32` | `32px` |
| `--spacing-36` | `p-36`, `gap-36`, `h-36`, `w-36` | `36px` |
| `--spacing-40` | `p-40`, `gap-40`, `h-40`, `w-40` | `40px` |
| `--spacing-44` | `p-44`, `gap-44`, `h-44`, `w-44` | `44px` |
| `--spacing-48` | `p-48`, `gap-48`, `h-48`, `w-48` | `48px` |
| `--spacing-52` | `h-52`, `min-h-52` | `52px` |
| `--spacing-56` | `p-56`, `gap-56`, `h-56`, `w-56` | `56px` |
| `--spacing-60` | `p-60`, `gap-60`, `h-60`, `w-60` | `60px` |
| `--spacing-64` | `p-64`, `gap-64`, `h-64`, `w-64` | `64px` |
| `--spacing-72` | `p-72`, `gap-72`, `h-72`, `w-72` | `72px` |
| `--spacing-80` | `p-80`, `gap-80`, `h-80`, `w-80` | `80px` |
| `--spacing-96` | `p-96`, `gap-96`, `h-96`, `w-96` | `96px` |
| `--spacing-100` | `h-100`, `w-100`, `translate-y-100` | `100px` |

## Large spacing scale

| Token | Tailwind examples | Value |
|---|---|---:|
| `--spacing-120` | `p-120`, `gap-120`, `h-120`, `w-120` | `120px` |
| `--spacing-140` | `p-140`, `gap-140`, `h-140`, `w-140` | `140px` |
| `--spacing-160` | `p-160`, `gap-160`, `h-160`, `w-160` | `160px` |
| `--spacing-180` | `p-180`, `gap-180`, `h-180`, `w-180` | `180px` |
| `--spacing-200` | `p-200`, `gap-200`, `h-200`, `w-200` | `200px` |
| `--spacing-220` | `p-220`, `gap-220`, `h-220`, `w-220` | `220px` |
| `--spacing-240` | `p-240`, `gap-240`, `h-240`, `w-240` | `240px` |
| `--spacing-260` | `p-260`, `gap-260`, `h-260`, `w-260` | `260px` |
| `--spacing-280` | `p-280`, `gap-280`, `h-280`, `w-280` | `280px` |
| `--spacing-300` | `p-300`, `gap-300`, `h-300`, `w-300` | `300px` |
| `--spacing-320` | `p-320`, `gap-320`, `h-320`, `w-320` | `320px` |
| `--spacing-340` | `p-340`, `gap-340`, `h-340`, `w-340` | `340px` |
| `--spacing-360` | `p-360`, `gap-360`, `h-360`, `w-360` | `360px` |
| `--spacing-380` | `p-380`, `gap-380`, `h-380`, `w-380` | `380px` |
| `--spacing-400` | `p-400`, `gap-400`, `h-400`, `w-400` | `400px` |
| `--spacing-420` | `p-420`, `gap-420`, `h-420`, `w-420` | `420px` |
| `--spacing-440` | `p-440`, `gap-440`, `h-440`, `w-440` | `440px` |
| `--spacing-460` | `p-460`, `gap-460`, `h-460`, `w-460` | `460px` |
| `--spacing-480` | `p-480`, `gap-480`, `h-480`, `w-480` | `480px` |
| `--spacing-500` | `p-500`, `gap-500`, `h-500`, `w-500` | `500px` |
| `--spacing-520` | `p-520`, `gap-520`, `h-520`, `w-520` | `520px` |
| `--spacing-540` | `p-540`, `gap-540`, `h-540`, `w-540` | `540px` |
| `--spacing-560` | `p-560`, `gap-560`, `h-560`, `w-560` | `560px` |
| `--spacing-580` | `p-580`, `gap-580`, `h-580`, `w-580` | `580px` |
| `--spacing-600` | `p-600`, `gap-600`, `h-600`, `w-600` | `600px` |
| `--spacing-620` | `p-620`, `gap-620`, `h-620`, `w-620` | `620px` |
| `--spacing-640` | `p-640`, `gap-640`, `h-640`, `w-640`, `max-w-640` | `640px` |
| `--spacing-660` | `p-660`, `gap-660`, `h-660`, `w-660` | `660px` |
| `--spacing-680` | `p-680`, `gap-680`, `h-680`, `w-680` | `680px` |
| `--spacing-700` | `p-700`, `gap-700`, `h-700`, `w-700` | `700px` |
| `--spacing-720` | `max-w-720`, `w-720` | `720px` |
| `--spacing-880` | `max-w-880`, `w-880` | `880px` |

---

# Containers

| Token | Tailwind class | Value | Usage |
|---|---|---:|---|
| `--container-1600` | `max-w-1600` | `1600px` | Main page shell |
| `--container-1300` | `max-w-1300` | `1300px` | Narrower large layouts |

---

# Border Radius

| Token | Class | Value | Usage |
|---|---|---:|---|
| `--radius-4` | `rounded-4` | `4px` | Checkbox control surface (`components/ui/checkbox.tsx`) |
| `--radius-xxs` | `rounded-xxs` | `8px` | Text fields, compact controls |
| `--radius-xs` | `rounded-xs` | `12px` | Mobile cards, small surfaces |
| `--radius-sm` | `rounded-sm` | `16px` | Desktop cards, buttons |
| `--radius-md` | `rounded-md` | `20px` | Mobile sections, modals |
| `--radius-lg` | `rounded-lg` | `32px` | Desktop sections, large surfaces |
| `--radius-full` | `rounded-full` | `999px` | Pills, avatars, icon buttons |

---

# Shadows

| Token | Class | Value | Usage |
|---|---|---|---|
| `--shadow-sm` | `shadow-sm` | `0 1px 4px rgba(0, 0, 0, 0.06)` | Inputs, small cards |
| `--shadow-md` | `shadow-md` | `0 4px 16px rgba(0, 0, 0, 0.10)` | Cards, dropdowns |
| `--shadow-lg` | `shadow-lg` | `0 8px 32px rgba(0, 0, 0, 0.12)` | Modals, popovers |

---

# Layout System

## Page shell

Pages should follow the project shell unless a route has a specific reason not to:

```tsx
<main className="min-h-screen bg-surface-primary text-text-primary">
  <div className="mx-auto max-w-1600 px-16 lg:px-40">
    ...
  </div>
</main>
````

The page shell controls:

* global max width
* outer page gutters
* main page background

Do not duplicate `mx-auto max-w-1600` inside sections.

---

## Section spacing

### Desktop

Primary sections:

```txt
px-60 py-120
```

Secondary/surface sections:

```txt
p-60
```

### Mobile

All sections:

```txt
px-20 py-48
```

---

## Inner spacing

Spacing between main blocks inside a section, such as title and card row/list:

```txt
mobile: gap-32
desktop: gap-40
```

---

## Section radius

Large section surfaces:

```txt
mobile: rounded-md
desktop: rounded-lg
```

---

## Content card radius

Content cards:

```txt
mobile: rounded-xs
desktop: rounded-sm
```

---

# Folder Structure (Current)

Actual component organization in this repo:

```txt
components/
  blocks/           # Navigation, Footer, InnerPageHero, sliders, etc.
  cards/            # ContentCard, PlatformInfoCard, StatsCard, SideCard, OrderCard, …
  icons/
  playbook/         # PlaybookList
  sections/
    company/
    contact/
    groundwork/     # Groundwork page sections
    home/
    legal/
    platform/       # Platform route sections (code remains; hidden from primary nav)
    resources/
    ventures/
  ticker/           # Ticker (generic), TickerGroundwork
  ui/               # Button, Link, TextField, Dropdown, …

app/
  globals.css       # @theme tokens and global animation utilities
  groundwork/       # /groundwork page

public/             # Static assets; reference as /path from site root
```

## Future organization recommendation (not applied)

These are suggestions only — do not treat them as current structure:

* Consolidate all tickers under `components/ticker/` with a shared primitive (already partially done).
* Keep marketing cards in `components/cards/` rather than `components/ui/`.
* Avoid moving `public/` assets without updating every reference and running visual regression checks.

---

# Locked / Do-Not-Touch Notes

Aligned with `AGENT.md`:

* **Platform** — Homepage `Platform` section, `/platform` route, and related assets/components remain in the codebase even when not linked from primary navigation. Do not delete hidden Platform code or assets without explicit approval.
* **Groundwork** — Groundwork sections, logos, and page assets are active production UI.
* **Locked components** (do not refactor layout, spacing, responsive behavior, image sizes, or API without asking): `InnerPageHero`, `Breadcrumb`, `Pill`, `SliderControls`, `ProjectSlider`.
* **Public assets** — Reference from `/…` (site root), never local Windows paths. Do not move images without updating all references and visual regression testing.

---

# Asset Paths (Key Shared)

Public files live under `public/` and must be referenced from the site root:

| Path | Usage |
|---|---|
| `/logo.svg` | Default Framework Island logo (nav, footer) |
| `/logoGroundwork.svg` | Groundwork logo (nav/footer on `/groundwork`) |
| `/logomarkGroundwork.svg` | Groundwork logomark (`Implementation` section) |
| `/images/hero/hero-groundwork.webp` | `InnerPageHero` `variant="groundwork"` |
| `/images/logos/logo-new.png` | Platform layer ticker (`components/sections/platform/platform-layer.tsx`) — not used by `TickerGroundwork` |
| `/images/illustrations/06.webp` | Groundwork `HowWeWork` |
| `/images/illustrations/07.webp` | Groundwork `Ecosystem` |

**Review note:** Some briefs refer to `/images/illustration-6b.webp` and `/images/illustration-7.webp`; the implemented paths are `/images/illustrations/06.webp` and `/images/illustrations/07.webp`.

---

# Groundwork Page (`/groundwork`)

Composed in `app/groundwork/page.tsx`. Section order:

1. `Navigation`
2. `InnerPageHero` — `variant="groundwork"`
3. `Infrastructure` — `components/sections/groundwork/infrastructure.tsx`
4. `Implementation` — `components/sections/groundwork/implementation.tsx`
5. `HowWeWork` — `components/sections/groundwork/how-we-work.tsx`
6. `Approach` — `components/sections/groundwork/approach.tsx`
7. `BuildingScale` — `components/sections/groundwork/building-scale.tsx`
8. `Ecosystem` — `components/sections/groundwork/ecosystem.tsx`
9. `Cta` — `components/sections/groundwork/cta.tsx`
10. `Footer` + `FooterBottom`

### Section reference

| Section | Path | Purpose | Main components / assets |
|---|---|---|---|
| Infrastructure | `infrastructure.tsx` | Stats + partner logo marquee | `StatsCard`, `TickerGroundwork`; stats: `250+`, `30+`, `~30` |
| Implementation | `implementation.tsx` | Service areas with CTAs | `SideCard`, gradient `bg-gradient-to-b from-surface-secondary to-surface-primary`, `/logomarkGroundwork.svg` |
| HowWeWork | `how-we-work.tsx` | Agency positioning + bullet lists | `Button` `stroke`, `/images/illustrations/06.webp`; inline `list-disc` lists (not `PlaybookList`) |
| Approach | `approach.tsx` | Three-step process | `OrderCard` on `bg-surface-secondary` |
| BuildingScale | `building-scale.tsx` | Founder-led fit criteria | `PlatformInfoCard` `variant="list"` |
| Ecosystem | `ecosystem.tsx` | Dark ecosystem block | `PlaybookList` `unordered`, `/images/illustrations/07.webp` |
| Cta | `cta.tsx` | Closing CTA | `Button` `fill` `large`, copy “Build Your Quote Now”, `href="#"` |

**Review notes:**

* `app/groundwork/page.tsx` passes `eyebrow` to `InnerPageHero`, but `GroundworkHero` does not render an eyebrow.
* `Cta` uses `Button variant="fill"`, not `strokeAccent` (hero CTA does use `strokeAccent`).

---

# Components

## Button

Implemented in:

```txt
components/ui/button.tsx
```

Polymorphic: renders native `<button>` when `href` is omitted, or `next/link` when `href` is set.

### Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `variant` | `"fill"` \| `"stroke"` \| `"strokeAccent"` | `"fill"` | See variants below |
| `size` | `"small"` \| `"large"` | `"small"` | `small`: `h-36 px-20`; `large`: `h-48 px-24` |
| `disabled` | `boolean` | `false` | Button: native `disabled`. Link: `span` with `aria-disabled`, no navigation |
| `href` | `string` | — | When set, renders `NextLink` |
| `className` | `string` | — | Merged last via `cn()` |

### Variants

| Variant | Appearance | Hover / active |
|---|---|---|
| `fill` | `bg-text-primary`, `text-surface-primary` | Skewed `before` overlay slides in with `bg-brand-secondary`; `active:scale-95` |
| `stroke` | Transparent, `border-border`, `text-text-primary` | `hover:border-text-primary`, `hover:bg-surface-secondary` |
| `strokeAccent` | Transparent, `border-brand-secondary`, `text-surface-primary` | Same skewed orange fill transition as `fill` (`before:bg-brand-secondary`, `hover:before:translate-x-0`); `active:scale-95` |

Disabled (all variants): `disabled:bg-border` or `disabled:border-border`, `disabled:text-border` / `disabled:text-surface-primary` as implemented; fill/strokeAccent hide the `before` overlay when disabled.

### Usage

```tsx
<Button variant="fill" size="small">Get in Touch</Button>
<Button href="/contact" variant="strokeAccent" size="large">Build Your Quote Now</Button>
```

Groundwork hero CTA: `variant="strokeAccent"`, `size="large"`, `href="#"` (placeholder).

---

## TextField

Implemented in:

```txt
components/ui/text-field.tsx
```

| Element             | Typography     | Color tokens                                                                                        |
| ------------------- | -------------- | --------------------------------------------------------------------------------------------------- |
| Label               | `text-body-md` | `text-text-secondary`; required asterisk `text-brand-secondary`; disabled label `text-border`       |
| Input value         | `text-body-md` | `text-text-primary`; placeholder `placeholder:text-text-secondary`; disabled `disabled:text-border` |
| Helper / error line | `text-body-sm` | Helper: `text-text-secondary`; error copy: `text-brand-secondary`                                   |

| Metric                    | Classes                                                         |
| ------------------------- | --------------------------------------------------------------- |
| Label → field gap         | `gap-12`                                                        |
| Field height              | `h-48`                                                          |
| Field padding             | `px-16 py-12`                                                   |
| Field radius              | `rounded-xxs`                                                   |
| Default / disabled border | `border-border`                                                 |
| Hover / focus border      | `hover:border-text-primary`, `focus-within:border-text-primary` |
| Error border              | `border-brand-secondary`                                        |
| Error icon                | `CircleAlert`, `h-20 w-20`, `text-brand-secondary`              |

---

## Dropdown

Implemented in:

```txt
components/ui/dropdown/
```

Expected files:

```txt
dropdown.tsx
dropdown-list.tsx
dropdown-item.tsx
index.ts
```

Dropdown is a composed UI system.

### DropdownItem

* Supports default, selected, disabled states
* Uses `role="option"`
* Selected state shows a check icon
* Disabled state must not be selectable
* Uses token classes only

### DropdownList

* Desktop: classic dropdown list
* Mobile: bottom drawer with overlay
* Uses `DropdownItem` for options
* Supports `open`, `items`, `selectedValue`, `onSelect`, `onOpenChange`

### Dropdown

* Controls open / close state
* Supports controlled and uncontrolled value
* Trigger uses `aria-expanded` and `aria-haspopup="listbox"`
* Desktop uses dropdown list
* Mobile uses drawer behavior through `DropdownList`

---

## ContentCard

Implemented in:

```txt
components/cards/content-card.tsx
```

`ContentCard` is the shared card primitive for marketing content tiles.

Variants:

| Variant     | Purpose                   | Key props                                                                       |
| ----------- | ------------------------- | ------------------------------------------------------------------------------- |
| `principle` | Numbered principle tiles  | `number`, `title`, `description`, optional `illustrationSrc`, `illustrationAlt` |
| `blog`      | Article preview           | `imageSrc`, `imageAlt`, `date`, `author`, `title`, `description`                |
| `template`  | Resource/template preview | `iconSrc` or `imageSrc`, `imageAlt`, `category`, `title`, `description`         |

### Shared card behavior

Default:

```txt
bg-surface-secondary
border-transparent
rounded-xs md:rounded-sm
```

Hover:

```txt
hover:bg-surface-primary
hover:border-border
hover:-translate-y-2
hover:shadow-md
transition-[transform,box-shadow,background-color,border-color]
duration-300
ease-out
```

Cards must be fluid:

```txt
w-full
min-w-0
```

Do not add fixed width unless the variant explicitly requires it.

### Blog variant

* outer padding: `p-4`
* image: `h-200`, full width, `rounded-xs`, `object-cover`
* copy block: `p-12 md:p-16`
* title: full text, no truncation
* description: `line-clamp-3`
* meta: `text-label text-text-secondary`

### Template variant

* height: `h-360`
* padding: `p-16 md:p-20`
* illustration: `h-80 w-80`
* content aligned with space between top illustration and lower copy
* category: `text-label text-brand-primary`

### Principle variant

* mobile: fluid width
* desktop: `md:w-320 md:h-320 md:min-w-320 md:max-w-320`
* padding: `p-16 md:p-20`
* number slot: `h-52`
* number: `text-h2 text-border`
* optional illustration replaces number on hover with matched-height crossfade

---

## PlatformInfoCard

Implemented in:

```txt
components/cards/platform-info-card.tsx
```

Purpose: image + title + description or checklist-style list. Use for platform overview tiles, founder-fit criteria, and similar marketing blocks.

### Variants

| Variant | Required props | Body content |
|---|---|---|
| `description` (default) | `description: string` | Paragraph |
| `list` | `variant="list"`, `items: string[]` | `PlaybookList` `variant="unordered"` with `gap-6 md:gap-8` |

Shared props: `title`, `imageSrc`, optional `imageAlt`, `imageClassName`, `className`.

### Image behavior

* No boxed container around the image — `next/image` with `fill` inside a sized wrapper only
* Wrapper: mobile `h-64 w-64`, desktop `md:h-80 md:w-80`
* `object-contain`; optional `imageClassName` (e.g. `mix-blend-darken`)
* `sizes="(min-width: 768px) 80px, 64px"`

### Typography

* Title: `text-h3 text-brand-primary`
* Description: `text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary`

### Used in

* `components/sections/home/platform.tsx` — `description`
* `components/sections/home/roles.tsx` — `description`
* `components/sections/ventures/platform-overview.tsx` — `description`
* `components/sections/groundwork/building-scale.tsx` — `list`
* `app/playbook/page.tsx` — both variants (playground)

---

## StatsCard

Implemented in:

```txt
components/cards/stats-card.tsx
```

Purpose: animated stat value with title and description (Groundwork `Infrastructure`, playbook).

### Props

| Prop | Type |
|---|---|
| `value` | `string` — parsed for animation |
| `title` | `string` |
| `description` | `string` |
| `className` | optional |

### Animated counter

* Client component; `IntersectionObserver` at `threshold: 0.35` starts a **1200ms** ease-out cubic count-up once
* Parses `value` with regex `^([^0-9]*)([\d,.]+)(.*)$` — **prefix and suffix are preserved** (e.g. `~`, `+`, `%`, `x`, commas)
* Supported examples: `250+`, `80%`, `3.5x`, `~30`, `1,200+`, `30+`
* If parsing fails, displays the original string with no animation

### Typography

Stat value uses **hardcoded** sizes (not typography utilities):

```txt
mobile: text-[64px] leading-64 tracking-[-0.64px]
desktop: md:text-[80px] md:leading-80 md:tracking-[-0.8px]
font-extralight text-text-primary
```

Title: `text-h4 text-brand-primary`. Description: `text-body-md` secondary.

**Review note:** Consider adding documented typography tokens for stat display sizes instead of raw `text-[64px]` / `text-[80px]`.

---

## SideCard

Implemented in:

```txt
components/cards/side-card.tsx
```

Purpose: title, description, optional CTA via `TextLink` + `ArrowUpRight` when both `ctaLabel` and `href` are set.

### Props

`title`, `description`, optional `ctaLabel`, `href`, `className`.

### Used in

* `components/sections/home/work.tsx` — default and `variant="platform"`
* `components/sections/groundwork/implementation.tsx` — each area includes `ctaLabel="Talk to us"`, `href="/contact"`
* `app/playbook/page.tsx`

---

## OrderCard

Implemented in:

```txt
components/cards/order-card.tsx
```

Purpose: process / approach step — order label, title, description.

### Props

`index` (e.g. `"01"`), `title`, `description`, `className`.

* Index: `text-body-sm text-brand-primary`
* Title: `text-h3 text-text-primary`
* Gap: `gap-12 md:gap-16`

### Used in

* `components/sections/groundwork/approach.tsx`
* `app/playbook/page.tsx`

---

## VentureItemCard

Implemented in:

```txt
components/cards/venture-item-card.tsx
```

Purpose: Ventures list item — logo, pill, copy, external link, `ProjectSlider` image strip.

### Props

| Prop | Type | Default |
|---|---|---|
| `item` | `VentureItem` | required |
| `variant` | `"text-left"` \| `"text-right"` | `"text-left"` |
| `withGradient` | `boolean` | `false` — wraps section in top gradient + rounded surface |
| `className` | optional | |

### Used in

* `components/sections/ventures/venture-list.tsx`

---

## PlatformDetailCard

Implemented in:

```txt
components/cards/platform-detail-card.tsx
```

Platform route detail UI (separate from `PlatformInfoCard`). Keep in place with Platform pages.

---

## PlaybookList

Implemented in:

```txt
components/playbook/playbook-list.tsx
```

Shared checklist-style list — **not** a separate `CheckList` component.

### Variants

| Variant | Element | Marker |
|---|---|---|
| `unordered` | `<ul>` | Teal square + white `Check` icon |
| `ordered` | `<ol>` | Teal square + index number |

### Layout

* Default list gap: `gap-20` between items
* Item: `flex items-start gap-8`, `text-body-md font-light leading-24 tracking-[-0.16px] text-text-secondary`
* Override spacing via `className` (e.g. `gap-6 md:gap-8` on `PlatformInfoCard` and `Ecosystem`)
* `list-none`, no native bullets

### Used in

* `PlatformInfoCard` (`variant="list"`)
* `components/sections/groundwork/ecosystem.tsx` — `unordered` with `itemClassName="!text-surface-primary"` on dark surface
* `app/playbook/page.tsx`

**Note:** `HowWeWork` uses native `list-disc` bullet lists, not `PlaybookList`.

There is no separate checklist component beyond `PlaybookList` `variant="unordered"`.

---

## TeamCard

Used in Company team section.

Rules:

* Mobile layout: image left, copy right
* Desktop layout: image above, copy below
* Image:

  * mobile: `h-80 w-80`
  * desktop: `md:h-100 md:w-100`
* Image radius:

  * mobile: `rounded-xs`
  * desktop: `md:rounded-sm`
* Image border: `border border-border`
* Name: `text-h4 text-brand-primary`
* Role: `text-label uppercase text-text-secondary`
* LinkedIn icon:

  * wrapper: `h-24 w-24`
  * icon: 24px via child selector if needed

---

## SliderControls

Implemented in:

```txt
components/ui/slider-controls.tsx
```

Use this as the single shared component for slider/carousel controls.

Variants:

```txt
dots
arrows
combined
```

| Variant    | Container                                | Inner layout                                               |
| ---------- | ---------------------------------------- | ---------------------------------------------------------- |
| `dots`     | `rounded-full bg-surface-secondary p-8`  | `gap-4`; dot hit target `h-20 w-20`; visible dot `h-8 w-8` |
| `arrows`   | `rounded-full bg-surface-secondary p-16` | `gap-12`; chevrons `h-20 w-20`                             |
| `combined` | same shell as arrows                     | `[prev][dots][next]`                                       |

Dot states:

```txt
inactive: bg-border
active: bg-text-primary
```

---

## Ticker (generic)

Implemented in:

```txt
components/ticker/ticker-principles.tsx
```

Export: `Ticker`. Generic marquee wrapper — duplicate children twice (`a` / `b` prefixes), linear infinite scroll.

### Props

`children`, `className`, `trackClassName`, `duration` (default `140s`), `mobileDuration` (falls back to `duration`).

### CSS (`app/globals.css`)

* `.ticker-track` — `ticker-scroll` keyframes, `translateX(0)` → `translateX(-50%)`
* Mobile duration: `--ticker-duration-mobile` (defaults to `--ticker-duration`)
* **Hover pause: desktop only** (`md:` breakpoint) — `animation-play-state: paused` on `.ticker-root:hover .ticker-track`
* `prefers-reduced-motion: reduce` — animation disabled
* Do not change `animation-duration` on hover (causes jump)

Default track: `flex w-max items-stretch gap-20`; root often `overflow-hidden py-8`.

---

## TickerGroundwork

Implemented in:

```txt
components/ticker/ticker-groundwork.tsx
```

Groundwork-specific logo strip used in `Infrastructure`.

### Behavior

* Section heading: “The Building Blocks Are Already There” (`text-h4`)
* Marquee: 12 logos × 2 tracks; `gap-32`, logo height `h-28`, `mix-blend-luminosity`
* Durations via inline style: `--ticker-duration: 90s`, `--ticker-duration-mobile: 70s`
* Uses global `.ticker-root` / `.ticker-track` classes (same reduced-motion rules)

### Asset

Current implementation uses **`/images/logos/aws.png`** (40×28), not `logo-new.png`.

**Review note:** `logo-new.png` appears in `components/sections/platform/platform-layer.tsx`, not in `TickerGroundwork`.

---

## InnerPageHero

Implemented in:

```txt
components/blocks/inner-page-hero.tsx
```

Variants:

```txt
inner       (default)
article
legal
groundwork
```

Legal and policy pages (Terms, Privacy, etc.) must reuse `InnerPageHero` with `variant="legal"`. Do not create a separate hero component.

**Locked component** — do not change layout, spacing, responsive behavior, image sizes, or API without explicit approval.

### Inner variant

* Used for inner pages
* Title supports colored trailing dot
* Description max width: `max-w-640`
* Illustration:

  * mobile: `h-200 w-200`
  * desktop: `md:h-560 md:w-560`
* Illustration aligned bottom-right
* Uses `next/image`

### Article variant

* Used for blog/template/article pages
* Includes breadcrumb
* Image:

  * mobile: full width, `h-200`
  * desktop: `480px × 280px`
* Image radius: `rounded-sm`
* Uses `next/image`

### Legal variant

* Used for Terms, Privacy Policy, and other legal/content pages
* Text-only surface hero (no illustration)
* Surface: `bg-surface-secondary`, `rounded-md md:rounded-lg`
* Padding: mobile `px-20 pt-40 pb-20`; desktop `md:px-60 md:pt-120 md:pb-60`
* Title: `text-h1`; optional subtitle: `text-body-lg text-text-secondary`
* Copy gap: `gap-12 md:gap-20`
* Desktop content aligns to the bottom of the hero (`md:justify-end`)
* Optional `breadcrumb` and `eyebrow`
* No `imageSrc` / `imageAlt` required

Usage:

```tsx
<InnerPageHero
  variant="legal"
  title="terms of service"
  description="Effective Date: June 1st, 2026"
/>

<InnerPageHero
  variant="legal"
  title="privacy policy"
  description="Effective Date: June 1st, 2026"
/>
```

### Groundwork variant

* No eyebrow rendered (even if passed from the page)
* Fixed image: `/images/hero/hero-groundwork.webp` (`GROUNDWORK_IMAGE_SRC`)
* Surface: `bg-text-primary`, title `text-surface-primary`, description `text-border`
* CTA under description: **“Build Your Quote Now”** — `Button` `size="large"` `variant="strokeAccent"` `href="#"`
* Mobile image: `absolute`, `top-240 right-0`, `h-200 w-200`, `translate-x-32 translate-y-32`, `object-cover object-right-bottom` (partially cropped)
* Desktop image: `md:absolute md:top-20 md:right-100`, `md:h-640 md:w-640`, `md:object-contain md:object-center`
* Entrance animations in styled-jsx; disabled under `prefers-reduced-motion: reduce`
* Groundwork logo/nav behavior lives in `Navigation`, not this component

---

## Navigation

Implemented in:

```txt
components/blocks/navigation.tsx
```

Client component; uses `usePathname()`. **Only exact `/groundwork`** switches the Groundwork variant (`pathname === "/groundwork"`).

### Default (all routes except exact `/groundwork`)

| Element | Value |
|---|---|
| Logo | `/logo.svg` → `/` |
| Menu order | Groundwork → `/groundwork`, Ventures → `/ventures`, Company → `/company`, Resources → `/resources` |
| CTA | “Get in Touch” → `/contact`, `Button` `fill` `small` (desktop), `large` full-width (mobile menu) |

### Groundwork (exact `/groundwork` only)

| Element | Value |
|---|---|
| Logo | `/logoGroundwork.svg` → `/groundwork` |
| Menu order | Framework Island → `/`, Ventures, Company, Resources (no Groundwork item) |
| CTA | “Get in Touch” → `/contact` (same as default) |

Templates, Blog, and Platform are **not** in the header.

### Mobile menu

* Full-viewport overlay with `mobile-menu-overlay-in/out` and `mobile-menu-panel-in/out` (see `app/globals.css`)
* Close delay `220ms`; Escape closes; `body` scroll locked while open
* Decorative bottom image: `/images/hero.webp`

---

## Breadcrumb

Implemented in:

```txt
components/ui/breadcrumb.tsx
```

Rules:

* Supports multiple items
* Linked items navigate normally
* Current item is visually muted
* Uses `text-body-md`
* Must truncate on mobile if needed

---

## Footer

Implemented in:

```txt
components/blocks/footer.tsx
```

Uses `isGroundworkRoute(pathname)` from `@/lib/site-links` — **only exact `/groundwork`** swaps to the Groundwork logo (`/logoGroundwork.svg` → `/groundwork`). Other routes use `/logo.svg` → `/`.

**Footer does not mirror header link sets.** Quicklinks come from `siteLinks` in `lib/site-links.ts`:

* framework island → `/`
* ventures → `/ventures`
* groundwork → `/groundwork`
* company → `/company`
* templates → `/templates`
* blog → `/blog`

There is no “Home” or “Platform” quicklink label. Platform is not in the footer list.

Mobile order:

1. Logo
2. Quicklinks (two columns)
3. Get Social
4. Footer image

Desktop layout:

* Left: logo + `/images/footer/footer-city.webp`
* Right: quicklinks + social

Surface: `bg-surface-secondary`, `rounded-md md:rounded-lg`, token padding.

**Review note:** Footer includes Templates and Blog links while primary navigation does not — intentional mismatch unless product asks to align them.

---

## FooterBottom

Implemented in:

```txt
components/blocks/footer-bottom.tsx
```

Contains:

* copyright
* Terms link
* Privacy Policy link

Rules:

* Should stay reusable
* Should align visually with footer
* Use token typography and colors

---

# Custom Animation Utilities

## Mission Text Reveal

Used by the Company Mission section.

Implementation uses:

```txt
.mission-text-reveal-overlay
```

Rules:

* base text uses `text-text-primary`
* overlay text uses `text-border`
* JS should only set `--mission-reveal`
* colors must remain token-based
* browser APIs must run only inside client-side effects
* max width for mission text: `max-w-880`

---

## Ticker Animation

Implemented in `app/globals.css`. Mobile uses `--ticker-duration-mobile`; desktop uses `--ticker-duration`. Hover pause applies **from `md` up only**:

```css
.ticker-track {
  animation-name: ticker-scroll;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  animation-duration: var(--ticker-duration-mobile, var(--ticker-duration, 140s));
  will-change: transform;
}

@media (min-width: 768px) {
  .ticker-track {
    animation-duration: var(--ticker-duration, 140s);
  }

  .ticker-root:hover .ticker-track {
    animation-play-state: paused;
  }
}

@media (prefers-reduced-motion: reduce) {
  .ticker-track {
    animation: none;
  }
}
```

Do not add additional ticker keyframes or hover duration changes.

---

## Spin Slow

Used for slow decorative rotation (e.g. `RotatingHero` on inner pages).

```css
.spin-slow {
  animation: spin-slow 180s linear infinite;
}
```

Respect `prefers-reduced-motion` in consuming components where animations are decorative.

---

## Mobile Menu Animation

Classes in `app/globals.css`:

* `mobile-menu-overlay-in` / `mobile-menu-overlay-out` — 280ms / 220ms opacity
* `mobile-menu-panel-in` / `mobile-menu-panel-out` — vertical slide + opacity
* Disabled under `prefers-reduced-motion: reduce`

---

## Section Gradients

Common pattern for surface transitions (Groundwork `Implementation`, `VentureItemCard` with `withGradient`):

```txt
bg-gradient-to-b from-surface-secondary to-surface-primary
```

Often combined with `border-b border-border` and top radius `rounded-t-md md:rounded-t-lg`.

---

# Image Rules

All images must use Next.js Image:

```tsx
import Image from "next/image"
```

Rules:

* never use raw `<img>`
* static images go in `public/images/`
* use descriptive filenames
* use `width` / `height` when possible
* use `fill` only when layout requires it
* always define `sizes` when using `fill`
* decorative images should use `alt=""`

---

# Component Rules

## Exports

Use named exports for components:

```tsx
export function ComponentName() {}
```

Avoid default exports except for Next.js route files.

---

## Props

Always type props:

```tsx
type ComponentProps = {
  className?: string
}
```

Reusable components should accept:

```tsx
className?: string
```

---

## Class merging

Use:

```tsx
import { cn } from "@/lib/utils"
```

Rules:

* default classes first
* `className` last
* do not concatenate class strings manually

Good:

```tsx
<div className={cn("p-16 bg-surface-secondary", className)} />
```

Avoid:

```tsx
<div className={"p-16 " + className} />
```

---

# Usage Rules

## Do

```tsx
<div className="bg-surface-secondary text-text-primary border border-border rounded-md p-24">
  <h2 className="text-h2">Section title</h2>
  <p className="text-body-md text-text-secondary">Body text</p>
</div>
```

## Don’t

```tsx
<div className="bg-white p-[23px] text-gray-800 text-xl">
```

Avoid:

* hardcoded colors
* arbitrary spacing
* raw Tailwind typography
* duplicate layout wrappers
* fixed card widths unless explicitly required
* creating new tokens without updating `app/globals.css`
* changing layout systems without explicit approval

---

# Maintenance Rules

When adding a new component:

1. Check if an existing UI component already solves the pattern.
2. Use tokens from `app/globals.css`.
3. Add reusable components to the playbook.
4. Update this document if the component introduces a new reusable pattern.
5. Do not update this document for one-off page-specific layout unless it becomes reusable.

When adding a new token:

1. Add it to `app/globals.css`.
2. Document it here.
3. Prefer extending existing scales instead of adding one-off values.

When adding a card or ticker under `components/cards/` or `components/ticker/`:

1. Document props, variants, and real usage locations in this file.
2. Add playbook examples if the component is reusable across pages.
