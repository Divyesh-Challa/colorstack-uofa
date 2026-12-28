---
name: ColorStack UofA
description: A dark site lit by the logo's three colours, with big condensed type and a 3D logo as the home page's one hero object.
colors:
  ground: "#07090A"
  sleeve: "#0E1112"
  raise: "#14181A"
  rule: "rgba(236,234,228,.12)"
  rule-strong: "rgba(236,234,228,.26)"
  ink: "#ECEAE4"
  mute: "#9BA39F"
  teal: "#54978B"
  green: "#18A04E"
  gold: "#E0C21A"
typography:
  display: "Sofia Sans Condensed, 800-900, uppercase"
  body: "Schibsted Grotesk"
  label: "JetBrains Mono, 500, uppercase"
motion:
  ease: "cubic-bezier(.16,1,.3,1)"
  spring: "cubic-bezier(.34,1.56,.64,1)"
---

# Design System: ColorStack UofA

Tokens and shared styles live in `src/layouts/Base.astro`.

## Colour
- Night ground, warm ink. Each inner page is lit by one of the three logo colours, set with `light` on `Base`.
- `.flood` is a solid field of colour; ink and ground swap inside it, so text on colour is always dark.
- Green is the primary action (`.btn.solid`).

## Type
Condensed uppercase for headings and names, set large. Mono labels for dates, counts and metadata. Schibsted Grotesk for everything read as a sentence.

## Each page has its own idea
- **Home:** the logo as a 3D stack of three floors (Events, Community, Get involved) that opens as you scroll. The stack stays on this page only.
- **Events:** the next date fills the page width; past events are grouped by season; the photo pile closes the page.
- **Class Stack:** courses stand on a shelf as textbook spines, taller when they have more resources.
- **Resources:** interview prep as a three-step staircase.
- **Get involved:** a name tag you can write on.

## Motion
Scroll-driven where supported, with view transitions between pages. Everything respects `prefers-reduced-motion`; without WebGL or with reduced motion, Home shows the flat logo and in-page photos.

## Rules
- Use the chapter's own photos and real event data. No invented numbers, sponsors, testimonials or exec names.
- Avoid dated posters outside the event they belong to.
- WCAG AA contrast, works at 360px wide.
