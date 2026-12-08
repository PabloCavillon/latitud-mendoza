---
name: Latitud Mendoza
description: Warm, postcard-like travel agency site rooted in Mendoza wine country and the Andes.
colors:
  terracotta: "#b35338"
  terracotta-deep: "#9a442d"
  andean-teal: "#0c4a4a"
  andean-teal-deep: "#083636"
  sun-gold: "#c9a24b"
  warm-sand: "#e6d4b2"
  sand-deep: "#dbbe90"
  sand-wash: "#f5ede2"
  cream-paper: "#faf8f5"
  ivory: "#fff7e8"
  charcoal-ink: "#1e252b"
  stone-hairline: "#e9ddcd"
  stone-hairline-deep: "#e2d2bd"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3rem, 6vw, 4.5rem)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 4vw, 2.75rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  title:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.375
  body:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "0.02em"
rounded:
  sm: "0.45rem"
  md: "0.6rem"
  lg: "0.75rem"
  xl: "1.05rem"
  2xl: "1.35rem"
  3xl: "1.65rem"
  4xl: "1.95rem"
  full: "9999px"
spacing:
  xs: "0.25rem"
  sm: "0.5rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  section: "4rem"
  section-lg: "7rem"
components:
  button-primary:
    backgroundColor: "{colors.terracotta}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.full}"
    padding: "0 1.25rem"
    height: "2.75rem"
  button-primary-hover:
    backgroundColor: "{colors.terracotta-deep}"
  button-sand:
    backgroundColor: "{colors.warm-sand}"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.full}"
    padding: "0 1.5rem"
    height: "3rem"
  button-outline-ink:
    backgroundColor: "transparent"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.full}"
    padding: "0 2rem"
    height: "3.5rem"
  card-surface:
    backgroundColor: "#ffffff"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.2xl}"
    padding: "1.75rem"
  badge-accent:
    backgroundColor: "{colors.terracotta}"
    textColor: "#ffffff"
    rounded: "{rounded.md}"
    padding: "0.25rem 0.75rem"
  nav-pill:
    backgroundColor: "rgba(255, 255, 255, 0.9)"
    textColor: "{colors.charcoal-ink}"
    rounded: "{rounded.full}"
    padding: "0.25rem"
---

# Design System: Latitud Mendoza

## Overview

**Creative North Star: "The Trailhead Postcard"**

This is a travel agency's storefront rendered as a stack of warm postcards: sun-baked sand and rust terracotta on cream paper, a deep Andean teal for the one night-time band, and full-bleed photography of vineyards, mountains and the local office doing the persuading. The system reads as friendly and regional rather than corporate-luxury. It trusts real places and real prices over abstraction, and it keeps a single accent voice so the photos stay the loudest thing on the page.

Density is editorial and generous: wide section padding, centered headline blocks, three-up card grids, and long-form Spanish copy set at comfortable measure. Type is one family doing all the work through weight and size. Shapes are soft and rounded, with fully pill-shaped actions and 2xl-rounded content cards, so the interface feels hand-cut and hospitable.

**Key Characteristics:**
- Warm cream ground with terracotta as the only saturated accent on light surfaces
- Full-bleed Andean photography, always with a dark gradient for legible white text
- One typeface (Plus Jakarta Sans), hierarchy by weight and size
- Pill actions, 2xl content cards, soft resting shadows that lift on hover
- Scroll-driven, CSS-only motion: staggered entrances, media zoom-out and a slow Ken Burns on full-bleed photography
- Teal reserved for the single 2027 departures band; gold only for star ratings

## Colors

A warm desert-and-vine palette: rust accent, sand support, one deep teal, cream ground.

### Primary
- **Trail Terracotta** (#b35338): the primary CTA fill, the active nav text, the icon color in contact tiles, the rule under section titles, selection background, and the scroll-progress bar. This is the brand's one voice.
- **Cellar Rust** (#9a442d): hover state for terracotta buttons and links, and the small uppercase "Viajes y turismo" descriptor under the wordmark.

### Secondary
- **Andean Teal** (#0c4a4a): the full-bleed background of the "Temporada 2027" section only. It marks the one moment the page goes dark and should stay rare.
- **Teal Shadow** (#083636): cards nested inside the teal band.
- **Sun Gold** (#c9a24b): star ratings exclusively.

### Neutral
- **Cream Paper** (#faf8f5): the page background for every light section.
- **Warm Sand** (#e6d4b2): the hero's primary CTA fill, light rules and check icons on teal.
- **Sand Deep** (#dbbe90): hover state for sand buttons.
- **Sand Wash** (#f5ede2): banded sections (stats, reviews), the footer, the mobile sheet, and image placeholders.
- **Ivory** (#fff7e8): text on terracotta and the selection foreground.
- **Charcoal Ink** (#1e252b): the base foreground and the dark outline button.
- **Stone Hairline** (#e9ddcd / #e2d2bd): section dividers and inner borders.

### Named Rules
**The One Warm Accent Rule.** Terracotta is the only saturated accent on light surfaces. Teal appears once, on the 2027 band; gold only on stars. If a screen needs a second accent, it needs less, not more.

**The Cream Ground Rule.** Light sections sit on cream (#faf8f5) or sand wash (#f5ede2). Pure white is reserved for cards and the frosted nav pill, never as a page background.

## Typography

**Display Font:** Plus Jakarta Sans (with ui-sans-serif, system-ui)
**Body Font:** Plus Jakarta Sans (with ui-sans-serif, system-ui)
**Label/Mono Font:** Mono is declared (`--font-mono`) but unused in the interface; do not introduce it.

**Character:** One geometric-humanist sans carrying everything from 7xl hero lines to 11px badges. The warmth comes from weight contrast and tight tracking on big headlines, not from a second face.

### Hierarchy
- **Display** (600, clamp 3rem–4.5rem, 1.02): hero headline and closing CTA headline only.
- **Headline** (600, clamp 1.875rem–2.75rem, 1.1): section titles and the "Quiénes somos"/contact headings.
- **Title** (600, 1.25rem, 1.375): card names, accordion prompts.
- **Body** (400, 1rem, 1.625): paragraph copy, capped around 55–65ch in FAQ answers.
- **Label** (600, 0.75rem, 0.02em): price notes, badges, nav descriptor.

### Named Rules
**The Single Voice Rule.** One family across display, body and labels. Hierarchy is weight and size only; never add a second typeface for display.

## Layout

A centered, max-width column system over a full-bleed photographic stage. Main marketing content caps at `max-w-7xl` (1280px) with `px-5` and `sm:px-6`; the nav pill caps at `max-w-6xl`, the FAQ at `max-w-5xl`, and centered section headers at `max-w-3xl`. Sections breathe at `py-16 lg:py-24`, with the flagship wine and departures sections at `py-20 lg:py-28`. The hero is a full-bleed `min-h-[88svh]` stage; detail-page heroes are `62–66svh` and bottom-aligned.

Grids collapse deliberately: stats 2→4 columns, wine and season cards 1→2→3, events and reviews 1→2/3, footer 1→4. The floating pill header is fixed with `px-3 pt-3` (5 on larger screens) and section scroll offsets reserve `scroll-mt-24` / `scroll-margin-top: 5.5rem` so anchors clear it. Density is airy on marketing surfaces and tighter inside cards (`p-6`–`p-8`).

## Elevation & Depth

Hybrid: photographic depth plus a small vocabulary of soft shadows. Imagery sits behind dark gradients (`from-black/70`), and interface elements use diffuse, low-opacity shadows rather than hard borders alone. Cards rest at `shadow-sm` and lift to `shadow-xl` on hover; the nav pill floats on a custom `0 10px 36px rgba(30,37,43,0.16)`; primary CTAs carry `shadow-md` to `shadow-xl`.

### Shadow Vocabulary
- **Card at rest** (`0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`): every white or sand card.
- **Card hover** (`0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`): the only hover feedback on cards.
- **Nav glass** (`0 10px 36px rgba(30, 37, 43, 0.16)`): the fixed pill header.
- **Action lift** (`shadow-md`–`shadow-xl`): CTA buttons, price badges, hero chips.

### Named Rules
**The Cinematic Scroll Rule.** Motion is CSS scroll-driven and progressive: sections enter on a view timeline (lift + fade), cards stagger, media zooms out slowly and the closing photo runs a slow Ken Burns. It is disabled under `prefers-reduced-motion`. Hover on cards changes only the shadow; UI chrome never scales.

## Shapes

Soft and hand-cut. Content containers use `rounded-2xl` (1.35rem) or `rounded-xl`; the sheet and accordion follow the same 2xl family. Anything that acts (CTA, nav link, filter chip, icon button) is fully rounded (`rounded-full`). Small badges are `rounded-md` (0.6rem). Photos are clipped with `overflow-clip` inside their card radius; there are no sharp-cornered action elements and no border-heavy framing beyond 1px stone hairlines.

### Named Rules
**The Pill for Action Rule.** If it can be clicked to act, it is a pill. If it holds content, it is 2xl. Nothing that acts gets a square corner.

## Components

### Buttons
- **Shape:** fully rounded pills for every marketing action (base button component is `rounded-lg`, but page CTAs override to `rounded-full`).
- **Primary:** terracotta fill, ivory text, `h-11`–`h-14`, `px-5`–`px-9`, semibold, often with a leading icon. Hover darkens to Cellar Rust.
- **Sand:** warm sand fill, near-black text, used on dark photo/teal surfaces. Hover to Sand Deep.
- **Outline Ink:** 2px charcoal border on transparent, charcoal text; inverts to charcoal fill with white text on hover.
- **Ghost:** used only for the mobile menu icon button.

### Chips / Badges
- **Style:** accent badges are terracotta with white text, `rounded-md`, ~11–12px semibold, `shadow-md`; on teal cards they invert to white fill with slate or teal text. Review highlight chips are white pills with a sand hairline border.

### Cards / Containers
- **Corner Style:** `rounded-2xl`.
- **Background:** white on light sections; teal-shadow on the departures band; sand wash for the "Qué organizamos" panel.
- **Shadow Strategy:** `shadow-sm` at rest, `shadow-xl` on hover (see Elevation).
- **Border:** 1px `stone-200/80` or stone hairline.
- **Internal Padding:** `p-6`–`p-9`.

### Inputs / Fields
No text inputs are shipped on these surfaces. The interactive field-like components are the accordion (white 2xl items, 1px border, `shadow-sm`, chevron rotates on open) and the mobile sheet (sand-wash panel, right side, `w-[85vw] max-w-xs`).

### Navigation
- **Style:** fixed floating pill, frosted white (`bg-white/90`, `backdrop-blur-md`), 1px white/70 border, nav shadow. Wordmark plus compass logo at left, links centered on `lg`, terracotta "Consultar" pill and menu button at right.
- **States:** links are stone-700 and hover terracotta; the active (scrollspy) link gets a sand-wash pill background with rust text. Mobile mirrors this inside the sheet.

### Signature Component: Compass Mark
The round compass ("rosa de vientos") image in a white circle with a stone ring, used in the nav and footer. On group hover it rotates a full 360° over 900ms with an easing curve, disabled under reduced motion. It is the brand's one playful motion moment.

## Do's and Don'ts

### Do:
- **Do** keep the cream ground (#faf8f5) under light sections and sand wash (#f5ede2) for banded sections and the footer.
- **Do** reserve terracotta for the single primary action and the active accent on any view.
- **Do** set every price and count in `tabular-nums`.
- **Do** ship motion as progressive enhancement behind `prefers-reduced-motion`.
- **Do** put white text on photography only over a dark gradient.
- **Do** use `text-balance` on headlines and `text-wrap: pretty` on paragraphs.

### Don't:
- **Don't** add a second typeface or a separate display font.
- **Don't** put `hover:scale` on cards; scroll motion belongs to section entrances and full-bleed media, not to buttons or navigation.
- **Don't** animate layout properties (width, height, top, left); scroll effects use transform, opacity and `clip-path`.
- **Don't** introduce dark surfaces beyond the teal departures band and the photo-overlaid hero/closing.
- **Don't** use pure black; the darkest surface is stone-900 or charcoal (#1e252b).
- **Don't** square off an action element or use more than one saturated accent per screen.
