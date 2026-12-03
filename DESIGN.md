---
name: ColorStack UofA
description: The chapter as a record release. Sleeve-black ground, wide heavy Archivo, hairline tracklists, and the logo's three colours kept to the record label.
colors:
  ground: "#0B0B0C"
  sleeve: "#151515"
  raise: "#1C1C1C"
  rule: "rgba(237,235,228,.14)"
  rule-strong: "rgba(237,235,228,.32)"
  ink: "#EDEBE4"
  mute: "#A3A098"
  white: "#FFFFFF"
  teal: "#54978B"
  green: "#18A04E"
  gold: "#E0C21A"
typography:
  display:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.2rem, 5.1vw, 4.6rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
    fontVariation: "\"wdth\" 125"
  headline:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 5.6vw, 4.4rem)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.035em"
    fontVariation: "\"wdth\" 125"
  section:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.7rem, 3.4vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontVariation: "\"wdth\" 125"
  statement:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.6vw, 2.1rem)"
    fontWeight: 500
    lineHeight: 1.22
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "1.2rem"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  lede:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.6vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Archivo, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.3
    fontFeature: "\"tnum\", \"lnum\""
rounded:
  focus: "2px"
  pill: "999px"
  round: "50%"
spacing:
  gutter: "clamp(16px, 4.5vw, 64px)"
  container: "1320px"
  section: "clamp(72px, 10vw, 128px)"
  row: "16px"
  sm: "8px"
  md: "12px"
  lg: "28px"
components:
  button-solid:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
    padding: "14px 22px"
  button-solid-hover:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    padding: "14px 22px"
  button-small:
    rounded: "{rounded.pill}"
    padding: "10px 16px"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.mute}"
    rounded: "{rounded.pill}"
    padding: "8px 14px"
  chip-pressed:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
    rounded: "{rounded.pill}"
  track-row:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    padding: "16px 4px"
  track-row-hover:
    backgroundColor: "{colors.raise}"
  side-marker:
    backgroundColor: "{colors.green}"
    rounded: "{rounded.round}"
    size: "10px"
---

# Design System: ColorStack UofA

## Overview

**Creative North Star: "Liner Notes"**

The chapter is a release. A season is an album, events are its tracklist, programs are its sides. The site is built like the back of a record sleeve: a near-black ground, warm off-white lettering set wide and heavy, and every list ruled with hairlines and tabular numerals. The only colour on the page is the logo's teal, green and gold, and it lives almost entirely on the spinning centre label of the record that slides out of the cover photo.

Density is calm and editorial. Sections open with a ruled side head (title left, a muted meta line or side marker right) and then run as lists, never as grids of equal cards. Imagery is the chapter's own photos and posters, shown as cover art: square on the home cover, uncropped and full colour for program posters and event pages.

Motion is the record's motion. On the home cover the record plays: the sleeve wipes up, the disc slides out turning and settles at 33⅓ rpm, the title is pressed on line by line, and the tonearm drops last. Pointer over the record tilts the sleeve, moves a sheen across it and spins the disc up. Everything else travels left to right, the way a track plays: rows fill on hover and wipe in on scroll, section rules draw, headings are set in a clip reveal, and a 1px line under the header tracks reading progress. Cover art morphs between a list row and its event page through a cross-document view transition while the header holds still. Posters slide out of their frames. A faint print grain sits over the whole page. The Stack page (/stack/) is the theme's lead: past events grouped by season as sleeves that stick under the header and pile up as you scroll, newest on top, with chapter photos below as a loose pile of tilted prints (ink border, deep bottom edge) that straighten on hover. The same pile (`.pile` > `.layer` > `.sheet` in Base.astro) carries Resources (interview prep built up in three layers, foundations at the bottom) and Get Involved (three ways to join). Sheets are physical objects, so they may cast the sleeve shadow. Under reduced motion all spatial movement, loops and view-transition animation stop; colour and opacity feedback stays.

**Key Characteristics:**
- Sleeve-black ground (#0B0B0C), warm ink (#EDEBE4), one muted grey; no gradients outside the record itself.
- One family, Archivo variable: width 125 at weight 800 in uppercase for display, normal width for everything else.
- The tracklist is the site's one list form; hairline rules separate rows; dates and counts use tabular numerals.
- Teal, green and gold stay on the record label, side markers and the gold "UofA".
- Pill-shaped controls, square images, no card chrome.

## Colors

A sleeve-black monochrome with warm off-white type, plus three brand colours spent sparingly.

### Primary
- **Label Gold** (#E0C21A): the outer ring of the record label, the "UofA" in the cover title (the one cited exception to the ring-only rule, because the title is where the brand is named), the third side marker. Also the system's signal colour: focus ring, text selection, caret, skip link, the "now playing" track number and a "closes soon" deadline.

### Secondary
- **Label Green** (#18A04E): the middle ring of the record label and the second side marker (Side A dot default, the Resource Lending program, "Come to an event").

### Tertiary
- **Label Teal** (#54978B): the inner ring of the record label and the first side marker (Side A on Programs, LeetNite, "Join the Discord").

### Neutral
- **Sleeve Black** (#0B0B0C): page ground, the text colour on solid buttons and pressed chips, theme-color.
- **Sleeve Card** (#151515): the partner panel and the placeholder behind images while they load.
- **Raised Row** (#1C1C1C): the fill that sweeps across a track row on hover or focus.
- **Liner Ink** (#EDEBE4): all primary type, solid buttons, pressed chips, the active nav underline.
- **Faded Ink** (#A3A098): secondary text: nav at rest, ledes, meta lines, sub-lines, labels in fact lists.
- **Hairline** (rgba(237,235,228,.14)): row and list dividers.
- **Strong Hairline** (rgba(237,235,228,.32)): the rule under a side head, the top of a fact list, the footer rule, outline-button borders.
- **Paper White** (#FFFFFF): the solid button on hover only.

### Named Rules
**The Centre Label Rule.** Teal, green and gold are the record label's three rings. Outside the disc they appear only as side markers (10px dots, program numbers and their link underline), the gold "UofA" in the cover title, and gold as a signal for focus, selection and time-critical state. They never fill a button, a background or a hover.

**The Monochrome Hover Rule.** Interaction moves along the ink scale: Faded Ink to Liner Ink for text, Liner Ink to Paper White for solid buttons, transparent to Raised Row for track rows. Hover never turns a colour on.

## Typography

**Display Font:** Archivo variable at "wdth" 125 (self-hosted, public/fonts/archivo-var.woff2, wdth 62–125, wght 100–900), falling back to system-ui
**Body Font:** Archivo at normal width, same file
**Label Font:** Archivo with tabular, lining numerals (`.num`)

**Character:** One family stretched two ways: wide, heavy, uppercase and tightly tracked like sleeve lettering for display, and plain normal-width Archivo for reading. The contrast comes from width and weight, not from a second face.

### Hierarchy
- **Display** (800, wdth 125, clamp(2.2rem, 5.1vw, 4.6rem), line-height 0.92, uppercase, -0.035em): the home cover title "ColorStack UofA" only. At its maximum it is the largest type on the site.
- **Headline** (800, wdth 125, clamp(2.4rem, 5.6vw, 4.4rem), 0.92, uppercase): page H1 on Events, Resources, Get involved; event pages use clamp(2.2rem, 5vw, 4.2rem). The closing line on home uses `.display` at clamp(2.2rem, 4.6vw, 4.2rem); program names use it at clamp(1.8rem, 4.2vw, 3.4rem).
- **Section** (800, wdth 125, clamp(1.7rem, 3.4vw, 2.75rem), 1, uppercase, -0.03em): H2 in every side head.
- **Statement** (500, clamp(1.4rem, 2.6vw, 2.1rem), 1.22): the one pull paragraph per page (Liner notes, For partners); emphasis is weight 700, never italic.
- **Title** (700, 1.2rem, 1.25): H3; track titles at 1.15rem; FAQ summaries at 1.12rem.
- **Lede** (400, clamp(1.1rem, 1.6vw, 1.3rem), 1.5, Faded Ink): the paragraph under a page H1, max 40em.
- **Body** (400, 17px, 1.55): running text, max 68ch, `text-wrap: pretty`.
- **Label** (600, 14–15px): nav, meta lines, track numbers, sub-lines, fact-list terms, chips, buttons (700, 15px).

### Named Rules
**The Tabular Rule.** Every date, time, count and track number carries `font-variant-numeric: tabular-nums lining-nums` so ruled lists align.

**The One Face Rule.** Archivo carries every role. Hierarchy comes from width (125 vs normal), weight (800 / 700 / 600 / 400) and case.

## Layout

A single centred column, max 1320px, with a fluid side gutter of clamp(16px, 4.5vw, 64px). Sections stack with clamp(72px, 10vw, 128px) of top padding and no background bands; the only filled block is the partner panel.

Each section opens with a **side head**: H2 on the left, a 14px muted meta line or side marker on the right, a Strong Hairline below. Content beneath is a ruled list: tracklist rows, program rows, resource rows, fact lists (term column 7.5–9.5em), FAQ disclosures.

The home cover is a two-column grid (0.85fr / 1.15fr): the record art left, the title, season line, lede, a three-row mini tracklist and the actions right, at least one viewport tall. Event pages reuse the same proportion with a sticky poster left. Programs are three-column rows (number, copy, poster up to 300px).

Responsive: the cover and event grids collapse to one column at 900px / 820px; on phones the cover's actions move above the mini tracklist so "Join the Discord" sits in the first screen. Two-column bodies collapse at 820px. Track rows drop their number and arrow at 640px and shrink the thumb to 52px. The header nav wraps to a full-width row at 720px. Everything works at 360px.

## Elevation & Depth

Flat by default. Depth belongs to physical objects only: the sleeve, the disc and an event poster cast long, soft, downward shadows as if lying on a table. Pages, rows and panels sit flat and are separated by hairlines and the three near-black steps (ground, sleeve, raise).

### Shadow Vocabulary
- **Sleeve** (`box-shadow: 0 30px 60px -20px rgba(0,0,0,.8), 0 2px 0 rgba(255,255,255,.04) inset`): the cover photo on home.
- **Disc** (`box-shadow: 0 24px 50px -18px rgba(0,0,0,.9)`): the vinyl record behind the sleeve.
- **Poster** (`box-shadow: 0 30px 60px -24px rgba(0,0,0,.85)`): the event poster on an event page.

### Named Rules
**The Object Shadow Rule.** Only things that exist as physical objects (sleeve, disc, poster) cast a shadow. UI never does.

## Shapes

Square images and square panels, round controls. Photos, posters, thumbs and the partner panel have no radius. Buttons, chips and vote buttons are full pills (999px). The record, its label and side markers are circles. The focus ring takes a 2px radius. Lines are 1px hairlines throughout; the only heavier marks are the 1px ink underline on the active nav link and the 1px coloured underline on a program link.

## Components

### Buttons
Quiet pills that brighten instead of changing colour.
- **Shape:** full pill (999px), 1px border.
- **Solid (primary):** Liner Ink fill, Sleeve Black text, 700 at 15px, 14px 22px padding. One per action group, used for Join the Discord, Register and Email the exec team.
- **Outline:** transparent with a Strong Hairline border and ink text; border goes to Liner Ink on hover.
- **Hover / Focus:** solid goes to Paper White; a trailing arrow icon nudges 3px right; press scales to 0.98. Focus is a 2px gold outline at 3px offset.
- **Small:** 10px 16px at 14px, used in the header and under the photo reel.

### Chips
- **Style:** transparent pill, Hairline border, Faded Ink 600 at 14px, 8px 14px.
- **State:** hover lifts text to ink and the border to Strong Hairline; pressed (`aria-pressed="true"`) is an ink fill with black text. Used for event filters and section jumps.

### Tracklist row (signature)
The site's one list form, for events everywhere.
- **Grid:** track number (2.5ch, zero-padded, muted) / 64px square thumb / title and sub-line / date and time, right-aligned and tabular / arrow; 16px 4px padding, Hairline below.
- **Hover / focus:** a Raised Row fill sweeps in from the left over 0.5s (`scaleX` 0 to 1), the arrow slides 4px and brightens.
- **States:** past rows at 0.72 opacity; a live row turns its number gold and shows a three-bar teal/green/gold equaliser with "Happening now"; rows within a week show relative time ("in 3 days"), computed in the browser.
- **Transition:** each thumb carries `view-transition-name: cover-<slug>` and morphs into the event poster. Only one element per page may carry a given name.

### Record (signature)
The home cover: a square chapter photo as the sleeve, with a black vinyl disc sliding 45% out from behind it over 1.4s and its grooves and three-ring label (gold outer, green middle, teal inner, around the logo) spinning once every 1.8s. Built in CSS from gradients; no raster disc.

### Side head and side markers
H2 left, meta right, Strong Hairline under. A side marker is a 10px circle in a label colour beside "Side A" / "Side B" (Side B uses Faded Ink). Program rows carry their colour on their number ("A1") and on the underline of their link; Get-involved columns carry it on a dot.

### Navigation
Sticky header on 94% Sleeve Black with a Hairline bottom: logo and "ColorStack **UofA**" left, three links (Faded Ink, 600 at 15px; ink on hover; ink text and 1px ink underline when current), a small solid "Join Discord" pill right. At 720px the links wrap to a full-width row under the brand.

### Footer (credits)
Strong Hairline top, logo and chapter line left, a three-column definition list (Community, Site, Contact) right in muted 15px type. Collapses to one column at 820px with a two-column credits list.

### Disclosure (FAQ)
Ruled `details` rows; 700 summary at 1.12rem with a plus icon that rotates 45° when open. Content height animates where `interpolate-size` is supported.

### Icons
Lucide outlines inlined as SVG at 18px default, 1.75 stroke, `currentColor`.

## Do's and Don'ts

### Do:
- **Do** set display type in Archivo at "wdth" 125, weight 800, uppercase, -0.035em, line-height 0.92.
- **Do** build every list as ruled rows with tabular numerals; use the tracklist row for anything that is an event.
- **Do** open sections with a side head: H2, a muted meta line or side marker, a Strong Hairline (rgba(237,235,228,.32)).
- **Do** keep teal, green and gold on the record label, side markers and the gold "UofA"; use gold for focus, selection and live or closing-soon state.
- **Do** show the chapter's own photos and posters: square cover art on the home sleeve, program and event posters uncropped and in full colour.
- **Do** keep one `view-transition-name` per event per page.
- **Do** stop every animation under `prefers-reduced-motion: reduce`.

### Don't:
- **Don't** fill buttons, backgrounds or hovers with teal, green or gold; hover moves along the ink scale (solid button to #FFFFFF).
- **Don't** set any type larger than the home cover title.
- **Don't** put a label above a heading; meta goes to the right of the side head or into a fact list.
- **Don't** lay content out as a row of equal cards or over a gradient hero.
- **Don't** add shadows to UI; only the sleeve, disc and poster cast them.
- **Don't** use generated imagery, stock photos, invented sponsors, numbers or quotes.
- **Don't** add a second typeface.

## Open (not shipped)

Ceiling items deferred from the Liner Notes build; not part of the system until they ship:
- CSU catalogue numbers on tracks (rows currently show a zero-padded track number).
- A people / credits section, waiting on real member data.
- A raster record disc (the disc is CSS).
