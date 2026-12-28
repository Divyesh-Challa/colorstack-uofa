# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
In priority order (confirmed 2026-12-02):
1. **Sponsors and recruiters**: companies and university partners judging whether the chapter is credible, active and worth funding or recruiting from.
2. **Current members**: UofA students checking the next event, interview-prep resources and open opportunities week to week, mostly on phones.
3. **Prospective members**: Black, Latinx and other underrepresented students (and allies) who just heard of ColorStack and are deciding whether to show up or join the Discord.

## Product Purpose
The official website of ColorStack UofA, the University of Alberta student chapter of ColorStack. It shows what the chapter does, lists events and opportunities, and routes people to the Discord, the forms and the sponsor contact. Success: a recruiter takes the chapter seriously within seconds; a student finds the next event and joins.

## Positioning
The UofA chapter of ColorStack, a national network (13,000+ members, 1,000+ schools, per colorstack.org) working to increase the number of Black and Latinx computing graduates who start rewarding tech careers. Local programs: LeetNite (tiered interview-prep nights), workshops and build nights, Resource Lending (LeetCode Premium and similar), Class Stack (shared class resources).

## Operating Context
Execs are non-technical and rotate yearly. They update events, opportunities and prep links in a Google Sheet, and approve class resources in a second, private one; the Astro site on GitHub Pages rebuilds about every 15 minutes to pick up edits. Rooms change, so a room belongs to an event and never to general copy. New events are announced on Instagram first; Discord is for chat, study groups and opportunities. Edmonton time zone.

## Capabilities and Constraints
- Content from a published Google Sheet (Events, Opportunities, Prep Links tabs); see README. Unpublished rows and Raw Notes never render.
- Class Stack submissions: Google Form into a private sheet, exec approval, then a public tab without names or emails.
- Pages: Home, Events (+ past events by season, per-event pages, .ics downloads, subscribable feed), Class Stack, Resources & Opportunities, Get Involved (FAQ), 404.
- Static build on GitHub Pages. No server, no database, no logins. Helpful-vote counter uses the free Abacus API.
- Links: Discord https://discord.gg/kuAVAyB6N7 · Instagram @colorstackuofa · colorstackuofachapter@gmail.com · interest form, lending form, Linktree.

## Brand Commitments
- Keep the chapter logo (`public/logo.png`) and its three colours: teal #54978B, green #18A04E, gold #E0C21A.
- Dark site (night ground #07090A, warm ink #ECEAE4); each page is lit in one program colour. References: apple.com product reveals, brandon.wtf, eugenius.com/3d, falsesaint.space. The logo appears twice per page at most: nav tile and, on Home, the exploded-axonometric scroll scene where each bar is a floor (Events, Community, Get involved) and the bars reassemble at Join.
- Imagery is the chapter's own photos and posters (`public/img/`).
- Canadian spelling (practise as verb, colour, centre). Warm, student-to-student voice.
- Craft bar: big-tech student/early-career program pages (Google, Shopify students).

## Evidence on Hand
Real: three past events (Welcome Back Sep 11, LeetNite Oct 13, Build Night Nov 20, 2026), posters and member photos in `public/img/`, national ColorStack figures. Absent and not to be invented: chapter member counts, sponsor names or logos, testimonials, placement numbers. Partners seen on posts: UAlberta Students' Union, Ada's Team, Notion (Build Night), but none are confirmed sponsors.

## Product Principles
1. Credible at a glance: a recruiter should see an active, well-run chapter without scrolling far.
2. The next step is always one tap away: Discord, next event, sponsor email.
3. Nothing breaks when execs forget things: empty states read as intentional.
4. Only real claims: no invented numbers, sponsors or quotes.

## Accessibility & Inclusion
WCAG AA contrast, keyboard-operable, reduced-motion respected, works at 360px width.
