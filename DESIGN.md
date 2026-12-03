---
name: ColorStack UofA
description: An established student org on white, anchored by black from the Instagram avatar, with the logo's three colours used sparingly and a 3D logo as the one hero moment.
colors:
  ground: "#FFFFFF"
  raise: "#F3F6F4"
  rule: "rgba(20,24,26,.1)"
  rule-strong: "rgba(20,24,26,.22)"
  ink: "#14181A"
  mute: "#55605C"
  black: "#0B0B0C"
  card-on-black: "#17191A"
  teal: "#54978B"
  green: "#18A04E"
  gold: "#E0C21A"
typography:
  family: "Public Sans (Google Fonts, 400–900), system-ui fallback"
  display: { fontSize: "clamp(2.4rem, 4.4vw, 4.1rem)", fontWeight: 900, letterSpacing: "-0.035em" }
  section: { fontWeight: 900, letterSpacing: "-0.03em" }
  body: { fontWeight: 400 }
motion:
  ease: "cubic-bezier(.16,1,.3,1)"
  spring: "cubic-bezier(.34,1.56,.64,1)"
---

# Design System: ColorStack UofA

## Overview
The site reads as a real, established chapter first: white pages, plain sentence-case headings, real photos and real events. Black comes from the Instagram avatar (the logo on black) and anchors each page: utility bar, nav logo tile, the home programs band, the footer. The logo's colours are accents, never wallpaper.

## Colours
- **Ground** white; **raise** `#F3F6F4` for soft panels (home partner block).
- **Ink** `#14181A` for text and 2px section rules; **mute** `#55605C` for secondary text.
- **Black** `#0B0B0C` for the anchors above; cards on black use `#17191A`.
- **Teal, green, gold** map to programs 1–3 (LeetNite, Resource Lending, Build and Pitch) and to small dots. Green is the primary action colour.
- Gold never carries text on white (fails contrast). On a gold fill, text is ink.

## Typography
Public Sans throughout. Headings 800–900, tight tracking, sentence case. No uppercase or wide-tracked labels.

## Layout
`--max` 1320px, `--pad` `max(16px, min(4.5vw, 64px))`. Sections stack with generous vertical rhythm; two-column grids collapse to one at 900px (home) or 760–820px (inner pages).

## Elevation and shape
- Radius 24px for cards, 28px for photos, 32px for large panels, pills for buttons and chips.
- Shadows are soft and ink-tinted (`rgba(20,24,26,.45)` max), never pure black.

## Components
- **Buttons:** `.btn` is an ink-outlined pill; `.btn.solid` / `.btn.join` are green with a soft glow. A spring scale on `:active`.
- **Logo tile:** the logo on a black rounded tile (nav) or the 3D tile (home hero only).
- **Logo3D:** three.js extruded bars with clearcoat, built from logo.png's measured geometry. Bars drop in bottom-first, tilt with the mouse, spread as the hero scrolls away. It pauses off-screen. Reduced motion or no WebGL leaves a static logo.
- **Program cards:** dark cards on the black band, a 6px top stripe in the program colour (a background layer, so the corners clip it cleanly), coloured number and pill.
- **Sheet pile:** white rounded cards that stick and stack on scroll (Stack, Resources, Get involved).
- **Event rows:** date, name, type · location, with a colour dot; the row shifts on hover.
- **Footer:** black, text only.

## Motion
- `.rv` elements fade, rise and unblur in when they enter view (IntersectionObserver), staggered with `--d`.
- The home h1 rises word by word; the home photo opens out from a tighter clip.
- Scroll-driven animations where supported; view transitions between pages.
- Everything respects `prefers-reduced-motion`.

## Do
- Use the chapter's own photos and real event data only.
- Keep the logo to the nav tile and the home hero.

## Don't
- No invented numbers, sponsors, testimonials or exec names.
- No repeated three-bar motifs as decoration.
- No dark-theme pages or pure-black shadows.
