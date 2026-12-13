````md
# Agent System — Framework Island

This file defines how AI agents such as Cursor, Codex, Claude, or other coding assistants must behave when working in this repository.

These rules are strict. If there is a conflict between generic best practices and this file, this file wins.

---

# 1. Core Principle

The current UI is the source of truth.

Do not “improve”, “clean up”, “abstract”, or “optimize” working components unless explicitly asked.

Priority order:

1. Preserve the current visual output
2. Respect the design system
3. Make the smallest safe change
4. Keep code readable
5. Avoid unnecessary abstraction

---

# 2. Project Stack

- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4
- Tokens defined in `app/globals.css` via `@theme {}`
- Global styles loaded from `app/globals.css`
- Font: Lexend, loaded via `app/layout.tsx` using `next/font`
- Design system documentation: `design-system.md`

---

# 3. Design System Hierarchy

Always follow this flow:

```txt
app/globals.css tokens
→ Tailwind utility classes
→ UI components
→ blocks / sections
→ app pages
````

Rules:

* Do not skip layers
* Do not hardcode token values in components
* Do not create one-off styling unless explicitly approved
* Do not introduce a new layout or styling system

All design tokens come from:

```txt
app/globals.css
```

This includes:

* colors
* spacing
* typography
* radius
* shadows

If a required value does not exist in `app/globals.css`, do not invent it. Ask first.

---

# 4. File Structure

Use this structure consistently.

```txt
app/
  layout.tsx
  page.tsx
  globals.css

components/
  ui/
  blocks/
  sections/
    home/
  icons/

lib/
  utils.ts

public/
  images/
```

---

## 4.1 `app/`

Use `app/` only for:

* routing
* page composition
* global layout
* metadata
* global CSS

Examples:

```txt
app/page.tsx
app/layout.tsx
app/globals.css
```

Rules:

* Pages compose existing components
* Pages should not contain large UI implementation details
* Pages should not contain repeated card or section markup unless explicitly required
* Homepage layout wrapper must remain in `app/page.tsx`

---

## 4.2 `components/ui/`

Use `components/ui/` for reusable low-level UI elements.

Examples:

```txt
components/ui/button.tsx
components/ui/link.tsx
components/ui/badge.tsx
components/ui/icon-button.tsx
components/cards/content-card.tsx
components/ui/text-field.tsx
components/ui/slider-controls.tsx
```

Use this folder for:

* buttons
* links
* inputs
* badges
* generic small primitives
* generic cards only if reused in multiple places

Rules:

* UI components must be generic
* UI components must not contain homepage-specific copy
* UI components must accept `className`
* UI components must use typed props
* `ContentCard` (`components/cards/content-card.tsx`) is the global content-card component. Do not add section-specific card components such as `PrinciplesCard`; use `ContentCard` variants instead.
* `SliderControls` (`components/ui/slider-controls.tsx`) is the single shared control for carousel/slider dots and arrow navigation (`dots`, `arrows`, and `combined` variants). Do not add separate `SliderDots` or `CarouselControls` components.

---

## 4.3 `components/blocks/`

Use `components/blocks/` for larger custom site blocks used across the site.

Examples:

```txt
components/blocks/navigation.tsx
components/blocks/footer.tsx
```

Use this folder for:

* Navigation
* Footer
* site-wide blocks
* reusable marketing blocks

Rules:

* Blocks may have custom layout
* Do not force generic section/layout rules onto blocks
* Navigation, Hero, and Footer are special/custom and should not be over-abstracted

---

## 4.4 `components/sections/`

Use `components/sections/` for page-specific sections.

Examples:

```txt
components/sections/home/hero.tsx
components/sections/home/comparison.tsx
components/sections/home/platform.tsx
components/sections/home/portfolio.tsx
components/sections/home/roles.tsx
components/sections/home/work.tsx
```

Use this folder for:

* homepage sections
* page-specific content sections
* sections with specific copy and layout

Rules:

* Section files should export one main named component
* Section components may contain local helper components
* Do not move section-specific cards into `components/ui/` unless they are reused elsewhere
* Do not add page-level max-width inside sections

---

## 4.5 `components/icons/`

Use `components/icons/` for custom SVG icon components.

Rules:

* Icons should be React components
* Icons should accept `className`
* Do not hardcode size unless required
* Prefer `currentColor`

---

## 4.6 `public/images/`

Use `public/images/` for static image assets.

Rules:

* Images must use descriptive names
* Prefer `.webp`
* Avoid large unoptimized files
* Do not use vague names like `image1.webp`, `img123.png`, or `final-final.png`

---

# 5. Homepage Layout Rules

The homepage layout is controlled in:

```txt
app/page.tsx
```

Expected structure:

```tsx
<main className="min-h-screen bg-surface-primary text-text-primary">
  <div className="mx-auto max-w-1600 px-16 lg:px-40">
    <Navigation />

    <Hero />

    <Comparison />

    <Platform />

    <Portfolio />

    <Roles />

    <Work />

    <Footer />
  </div>
</main>
```

This wrapper controls:

* max-width: `max-w-1600`
* horizontal page gutters: `px-16 lg:px-40`
* global page alignment

Strict rules:

* Do not remove this wrapper
* Do not replace this wrapper with a new layout system
* Do not add extra `Container` components inside homepage sections
* Do not add `mx-auto max-w-1600` inside homepage sections
* Do not move page-level layout responsibility into sections

---

# 6. Section Layout Rules

Sections should use explicit Tailwind classes.

---

## 6.1 Primary sections

Use for normal content sections:

```tsx
<section className="w-full px-20 py-48 md:px-60 md:py-120">
  ...
</section>
```

---

## 6.2 Surface sections

Use for sections with large rounded background surfaces:

```tsx
<section className="w-full">
  <div className="rounded-20 bg-surface-secondary px-20 py-48 md:rounded-32 md:p-60">
    ...
  </div>
</section>
```

Rules:

* Sections control vertical rhythm and internal spacing
* Sections do not control page width
* Sections must not use `max-w-*`
* Sections must not use `mx-auto`
* Do not introduce generic `Section`, `Container`, or `Surface` abstractions unless explicitly requested
* Prefer explicit classes over layout primitives in this project
* Shared card shells belong in `ContentCard` rather than new one-off card components in `components/sections/`

---

# 7. Component Rules

All React components must follow these rules.

---

## 7.1 Component exports

Use named exports:

```tsx
export function ComponentName({ className }: ComponentNameProps) {
  return <div className={cn("", className)} />
}
```

Avoid default exports unless required by Next.js pages/layouts.

Good:

```tsx
export function Button() {}
```

Avoid:

```tsx
export default function Button() {}
```

---

## 7.2 Props

Always type props.

Good:

```tsx
type CardProps = {
  title: string
  description: string
  className?: string
}
```

Rules:

* Use `type`, not `interface`, unless extending external types
* Include `className?: string` for reusable components
* Use `React.ReactNode` for children or icon slots
* Import React types when needed:

```tsx
import * as React from "react"
```

---

## 7.3 `className`

Reusable components should accept `className`.

Good:

```tsx
import { cn } from "@/lib/utils"

type CardProps = {
  className?: string
  children: React.ReactNode
}

export function Card({ className, children }: CardProps) {
  return (
    <div className={cn("rounded-sm bg-surface-secondary p-16", className)}>
      {children}
    </div>
  )
}
```

Rules:

* Use `cn()` for merging classes
* Put default system classes first
* Put `className` last
* Do not use string concatenation for class names

---

## 7.4 Utility: `cn()`

All class merging must use the `cn()` utility.

Import it from:

```tsx
import { cn } from "@/lib/utils"
```

`cn()` is built using:

* `clsx` for conditional class merging
* `tailwind-merge` for Tailwind conflict resolution

Good:

```tsx
<div className={cn("p-16 bg-surface-secondary", className)} />
```

Bad:

```tsx
<div className={"p-16 " + className} />
```

Bad:

```tsx
<div className={`p-16 ${className}`} />
```

Rules:

* Always use `cn()` when combining static and dynamic classes
* Do not manually resolve Tailwind conflicts
* Avoid boolean `&&` expressions if the local `cn()` type does not support `false`
* Use ternaries returning `undefined` when needed

Good:

```tsx
cn(
  "w-full",
  active ? "bg-brand-primary" : undefined,
  className
)
```

Avoid if TypeScript complains:

```tsx
cn(
  "w-full",
  active && "bg-brand-primary",
  className
)
```

---

## 7.5 Local helper components

Local helper components are allowed inside section files when they are only used there.

Example:

```tsx
function ComparisonCell() {
  ...
}
```

Rules:

* Do not move local helpers to `components/ui/` unless reused
* Keep local helpers below the main exported component

---

# 8. Styling Rules

Follow `design-system.md`.

All styling must come from token-based classes defined through:

```txt
app/globals.css
```

---

## 8.1 Colors

Use token classes only.

Good:

```tsx
text-text-primary
text-text-secondary
bg-surface-primary
bg-surface-secondary
text-brand-primary
bg-brand-primary
border-border
```

Never hardcode colors:

```tsx
text-[#151413]
bg-white
text-gray-700
border-[#d5d3cb]
```

---

## 8.2 Typography

Use custom typography classes only.

Good:

```tsx
text-display
text-h1
text-h2
text-h3
text-h4
text-body-lg
text-body-md
text-body-sm
text-label
```

Never use raw Tailwind font-size utilities:

```tsx
text-xl
text-2xl
text-4xl
text-sm
text-base
```

Exception: only allowed if explicitly requested and documented in the change.

---

## 8.3 Spacing

Use spacing tokens from `app/globals.css`.

Good:

```tsx
p-16
px-20
py-48
gap-32
mt-60
h-120
w-200
```

Avoid arbitrary values:

```tsx
p-[13px]
gap-[37px]
w-[147px]
```

Exception: arbitrary values may be used only when:

1. the value is truly unique
2. it cannot be represented by existing tokens
3. the reason is explained in the code review / response

---

## 8.4 Radius

Use token-based radius classes.

Good:

```tsx
rounded-xs
rounded-sm
rounded-md
rounded-lg
rounded-full
```

For homepage-specific existing classes also allowed:

```tsx
rounded-12
rounded-16
rounded-20
rounded-32
```

Do not invent new radius values.

---

## 8.5 Inline styles

Never use inline styles except for dynamic values that cannot be expressed with Tailwind.

Allowed:

```tsx
style={{ transform: `translateX(${position}px)` }}
```

Not allowed:

```tsx
style={{ padding: "24px", color: "#151413" }}
```

---

# 9. Image Rules

All images must use Next.js Image.

Import:

```tsx
import Image from "next/image"
```

Good:

```tsx
<Image
  src="/images/example.webp"
  alt="Descriptive alt text"
  width={200}
  height={200}
/>
```

Rules:

* Always use `next/image`
* Never use raw `<img>` tags
* Static images go in `public/images/`
* Prefer `.webp`
* Use descriptive file names
* Always provide meaningful `alt` text
* Use empty `alt=""` only for decorative images
* Use `width` and `height` when possible
* Use `fill` only when layout requires it
* Always define `sizes` when using `fill`
* Do not inline base64 images unless explicitly required

Bad:

```tsx
<img src="/images/example.webp" />
```

---

# 10. Figma MCP Rules

When using Figma MCP or extracting from Figma, follow these rules.

---

## 10.1 Naming

Use clean, semantic names.

Good:

```txt
button-primary
feature-card
comparison-row
platform-card
hero-media
```

Avoid Figma-generated names:

```txt
Frame 123
Group 45
Rectangle 98
```

---

## 10.2 Where extracted components go

Use this mapping:

```txt
Generic reusable control → components/ui/
Site-wide block → components/blocks/
Homepage-specific section → components/sections/home/
Custom icon → components/icons/
Static image asset → public/images/
```

Examples:

```txt
Figma button → components/ui/button.tsx
Figma navigation → components/blocks/navigation.tsx
Figma homepage platform section → components/sections/home/platform.tsx
Figma SVG icon → components/icons/icon-name.tsx
```

---

## 10.3 Extraction rules

When extracting from Figma:

* Translate Figma styles into existing tokens
* Do not copy raw pixel values blindly
* Do not create arbitrary Tailwind values unless required
* Replace Figma colors with token classes
* Replace Figma typography with existing typography utilities
* Keep component names semantic
* Remove unnecessary wrapper divs
* Do not preserve meaningless frame hierarchy

---

## 10.4 If Figma uses values not in tokens

Do not create new tokens automatically.

Instead:

1. map to the nearest existing token
2. mention the mismatch
3. ask whether a new token should be added

---

# 11. What NOT To Do

The agent must never do the following unless explicitly requested.

---

## 11.1 Layout

* NEVER remove the homepage wrapper in `app/page.tsx`
* NEVER move `max-w-1600` into sections
* NEVER add `Container` wrappers inside homepage sections
* NEVER introduce a new layout primitive system
* NEVER refactor Navigation, Hero, or Footer into generic layout components
* NEVER change page-level spacing without being asked

---

## 11.2 Styling

* NEVER hardcode colors
* NEVER use inline styles except for dynamic values
* NEVER use arbitrary values like `p-[13px]` unless justified
* NEVER use raw Tailwind typography like `text-xl`
* NEVER create new tokens without updating `app/globals.css`
* NEVER create a new visual style outside the design system

---

## 11.3 Code structure

* NEVER refactor working components without being asked
* NEVER rename exported components without being asked
* NEVER move files without being asked
* NEVER change public API of components unless required
* NEVER combine unrelated changes in one edit

---

## 11.4 Behavior

* NEVER guess design decisions
* NEVER “clean up” code just because it looks cleaner
* NEVER apply broad/global changes when the user asked for a local fix
* NEVER continue refactoring after something breaks

---

# 12. When To Ask vs When To Proceed

---

## 12.1 Proceed without asking when:

* fixing a clear TypeScript error
* fixing an import/export mismatch
* replacing a hardcoded color with an existing token
* applying an already-defined pattern from `design-system.md`
* making a small local change requested by the user
* formatting code without changing behavior
* fixing obvious typos
* replacing raw `<img>` with `next/image` when dimensions are clear

---

## 12.2 Ask before proceeding when:

* changing layout structure
* moving files
* renaming components
* creating new tokens
* adding new dependencies
* changing page-level wrappers
* changing Navigation, Hero, or Footer structure
* refactoring more than one component
* introducing abstractions
* using arbitrary values
* making a visual decision not specified by the user
* choosing image crop/focal point when not obvious

---

## 12.3 Stop immediately when:

* the layout changes unexpectedly
* a component no longer matches the previous visual output
* a refactor affects multiple unrelated files
* the agent is unsure which pattern is correct

Then report:

```txt
What changed:
What broke:
Likely cause:
Minimal recommended fix:
```

---

# 13. Refactoring Protocol

When asked to refactor, follow this protocol.

---

## Step 1 — Identify scope

List the exact files that will be touched.

Do not touch files outside the scope.

---

## Step 2 — Preserve output

Before changing layout, identify:

* parent wrapper
* section spacing
* max-width owner
* radius owner
* card spacing
* responsive behavior

---

## Step 3 — Make minimal change

Change only what is needed.

---

## Step 4 — Report

After the change, report:

* files changed
* what changed
* what was intentionally left unchanged
* any risks

---

# 14. Homepage Section Patterns

---

## 14.1 Comparison

Normal section.

Allowed pattern:

```tsx
<section className="w-full px-20 py-48 md:px-60 md:py-120">
  <div className="flex flex-col gap-32 md:gap-40">
    ...
  </div>
</section>
```

---

## 14.2 Platform

Surface section.

Allowed pattern:

```tsx
<section className="w-full">
  <div className="rounded-20 bg-surface-secondary px-20 py-48 md:rounded-32 md:p-60">
    ...
  </div>
</section>
```

---

## 14.3 Portfolio

Normal or card-based section.

Must preserve existing card layout.

---

## 14.4 Roles

Surface/custom section.

Do not simplify without checking current structure.

---

## 14.5 Work

Normal section.

Preserve spacing and grid/list behavior.

---

## 14.6 Navigation / Hero / Footer

Custom.

Do not standardize.

---

# 15. Final Rule

If a change makes the UI look worse, the change is wrong — even if the code looks cleaner.

Preserve the product first.

---

## Locked Components

The following components are finalized and must NOT be refactored unless explicitly requested:

- InnerPageHero
- Breadcrumb
- Pill
- SliderControls
- ProjectSlider

Rules:

- Do NOT change layout
- Do NOT change spacing
- Do NOT change responsive behavior
- Do NOT change image sizes
- Do NOT change component API

If a change is required, the agent must ask before modifying.




```
```
