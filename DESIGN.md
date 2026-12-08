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

<!-- impeccable:design-map -->
Name: Latitud Mendoza
Colors: primary: terracotta #b35338; secondary: andean-teal #0c4a4a; tertiary: sun-gold #c9a24b; neutral: warm-sand #e6d4b2; primary: terracotta-deep #9a442d; secondary: andean-teal-deep #083636 (+7 more in the sidecar)
Fonts: Plus Jakarta Sans (display, headline, title, body, label)
Spacing: xs 0.25rem, sm 0.5rem, md 1rem, lg 1.5rem, xl 2rem, section 4rem, section-lg 7rem
Radius: sm 0.45rem, md 0.6rem, lg 0.75rem, xl 1.05rem, 2xl 1.35rem, 3xl 1.65rem, 4xl 1.95rem, full 9999px
North Star: "The Trailhead Postcard"
Rules:
- The One Warm Accent Rule. Terracotta is the only saturated accent on light surfaces.
- The Cream Ground Rule. Light sections sit on cream (#faf8f5) or sand wash (#f5ede2).
- The Single Voice Rule. One family across display, body and labels.
- The Cinematic Scroll Rule. Motion is CSS scroll-driven and progressive: sections enter on a view timeline (lift + fade), cards stagger, media zooms out slowly and the closing photo runs a slow Ken Burns.
- The Pill for Action Rule. If it can be clicked to act, it is a pill.
Elevation:
- Card at rest: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)
- Card hover: 0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)
- Nav glass: 0 10px 36px rgba(30, 37, 43, 0.16)
- Action lift: shadow-md
Don't:
- Don't add a second typeface or a separate display font.
- Don't put `hover:scale` on cards; scroll motion belongs to section entrances and full-bleed media, not to buttons or navigation.
- Don't animate layout properties (width, height, top, left); scroll effects use transform, opacity and `clip-path`.
- Don't introduce dark surfaces beyond the teal departures band and the photo-overlaid hero/closing.
- Don't use pure black; the darkest surface is stone-900 or charcoal (#1e252b).
- Don't square off an action element or use more than one saturated accent per screen.
Do:
- Do keep the cream ground (#faf8f5) under light sections and sand wash (#f5ede2) for banded sections and the footer.
- Do reserve terracotta for the single primary action and the active accent on any view.
- Do set every price and count in `tabular-nums`.
- Do ship motion as progressive enhancement behind `prefers-reduced-motion`.
- Do put white text on photography only over a dark gradient.
- (+1 more)
Full: .impeccable/design-full.md (read a section when you need its detail)
