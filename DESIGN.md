---
name: Janesh E, portfolio
description: An AI/ML engineer's portfolio drawn as an attention field, where colour only ever means weight.
colors:
  carbon: "#0c0f12"
  surface: "#12161a"
  raise: "#181d22"
  line: "#242b32"
  line-strong: "#36404a"
  bone: "#e8ecef"
  dim: "#9aa4ad"
  faint: "#6b757e"
  heat-1-deep-teal: "#2a7f86"
  heat-2-teal: "#3fb8af"
  heat-3-lime: "#9ed36a"
  heat-4-pollen: "#e3d658"
  heat-5-amber: "#f5a83b"
typography:
  display:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(3.25rem, 9.2vw, 6rem)"
    fontWeight: 760
    lineHeight: 0.92
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 4.6vw, 3.5rem)"
    fontWeight: 680
    lineHeight: 1.02
    letterSpacing: "-0.03em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.625rem, 2.6vw, 2.25rem)"
    fontWeight: 660
    lineHeight: 1.08
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 108"
  lead:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.125rem, 1.6vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    fontVariation: "'wdth' 100"
  label:
    fontFamily: "Mona Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
  code:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
rounded:
  chip: "999px"
  control: "999px"
  thumb: "12px"
  frame: "16px"
spacing:
  grid: "24px"
  gutter: "clamp(20px, 4vw, 40px)"
  wrap: "1240px"
  section: "clamp(96px, 12vw, 168px)"
  nav: "64px"
components:
  button-primary:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.carbon}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "#ffffff"
    textColor: "{colors.carbon}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.bone}"
    rounded: "{rounded.control}"
    padding: "0 22px"
    height: "48px"
  tab:
    backgroundColor: "transparent"
    textColor: "{colors.dim}"
    rounded: "{rounded.control}"
    padding: "0 16px"
    height: "40px"
  tab-selected:
    backgroundColor: "{colors.bone}"
    textColor: "{colors.carbon}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.dim}"
    rounded: "{rounded.chip}"
    padding: "0 10px"
    height: "28px"
  skill:
    backgroundColor: "{colors.carbon}"
    textColor: "{colors.bone}"
    rounded: "{rounded.chip}"
    padding: "0 14px"
    height: "40px"
  frame:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.frame}"
---

# Design System: Janesh E, portfolio

## Overview

**Creative North Star: "The Attention Field"**

The page is a field of tokens and the visitor's pointer is the query. A faint 24px dot grid sits behind every section. Where attention lands, dots take weight and light up along a heat ramp, and curved attention lines draw from the query to the dots or items it attends to. The hero makes this literal on a live canvas that first denoises from noise into the grid. Later sections reuse the same idea: hovering a tool in the Stack draws lines to every project that used it.

The register is quiet and technical. It uses carbon ground, bone ink, hairline graphite rules, and one variable typeface whose width axis does the expressive work. Colour is scarce on purpose, so wherever it does appear it carries information.

It rejects the default developer portfolio: gradient-filled names, glowing cards, terminal-style heroes, emoji, and identical icon-plus-heading card grids.

**Key Characteristics:**
- Colour only means weight: the heat ramp appears where attention lands, never as decoration.
- One typeface (Mona Sans). Emphasis comes from weight and width (`wdth` 75 to 125), never from a second display face or gradient text.
- Real product screens, in thin-bordered frames, are the imagery.
- Motion is either the one orchestrated hero entrance or a response to the visitor (hover, select, scroll position).

## Colors

A near-black carbon ground with cool graphite neutrals. Colour comes from one five-stop heat ramp, from deep teal to amber, that encodes weight.

### Primary: the heat ramp
- **Deep Teal** (#2a7f86): the lowest weight that still registers; the outer edge of the hero's heat spot.
- **Teal** (#3fb8af): low weight. Linked-but-not-focused states (a skill linked to the hovered project), and the start of wire gradients.
- **Lime** (#9ed36a): middle weight. Active domain labels, "where" tags in the loop, dates on wins.
- **Pollen** (#e3d658): high weight. Results figures (91%, 95%), lit timeline nodes.
- **Amber** (#f5a83b): full weight. The query point, the current nav item, the focused item, the focus ring, text selection.

### Neutral
- **Carbon** (#0c0f12): page ground and the hero.
- **Surface** (#12161a): frames, figures, dialogs.
- **Raise** (#181d22): reserved for one step above surface.
- **Line** (#242b32): hairline dividers between rows and sections.
- **Line Strong** (#36404a): control borders, frame borders, idle dots.
- **Bone** (#e8ecef): primary text and the primary button.
- **Dim** (#9aa4ad): secondary text and leads (7.6:1 on carbon).
- **Faint** (#6b757e): meta text and labels only (fact terms, dates). Never body copy.

### Named Rules
**The Weight Rule.** A heat colour must answer "how much attention is here?" If it does not mark the query, the focus, the current item, a link strength or a measured result, it is grey or bone.

**The Real Logo Exception.** Third-party logos (Python, React, Claude, Gemini, Obsidian and others) keep their own brand colours. They are facts about the tool, not part of the palette.

## Typography

**Display, body and labels:** Mona Sans (variable: `wght` 200 to 900, `wdth` 75 to 125), fallback `ui-sans-serif, system-ui`.
**Code:** JetBrains Mono, only for literal code, commands and live measurements (the hero's denoising counter and query readout).

**Character:** a grotesk with a real width axis. Wide settings read engineered and confident. Hover and selection widen text so attention is visible in the type itself.

### Hierarchy
- **Display** (760, clamp(3.25rem, 9.2vw, 6rem), 0.92, `wdth` 125): the name in the hero only. It enters from `wdth` 75 with blur to 125 sharp.
- **Headline** (680, clamp(2.125rem, 4.6vw, 3.5rem), 1.02, `wdth` 112): section headings (h2).
- **Title** (660, clamp(1.625rem, 2.6vw, 2.25rem), 1.08, `wdth` 108): product names, certificates heading.
- **Hero role** (560, clamp(1.5rem, 3.2vw, 2.5rem), 1.12, `wdth` 106): the one-line role statement; the second clause sits in Dim.
- **Lead** (400, clamp(1.125rem, 1.6vw, 1.3125rem), 1.5, max 60ch): section intros, in Dim.
- **Body** (400, 1.0625rem, 1.6, max 68ch): descriptions, in Dim; Bone when it is the main statement.
- **Label** (500 to 600, 0.8125 to 0.9375rem): group labels, fact terms, meta. Sentence case, no tracking.

### Named Rules
**The Width Is Attention Rule.** Idle text sits at `wdth` 100. Hovered or selected text widens to 110 to 120 over 0.35 to 0.5s. Width is the type's way of showing focus; do not use it decoratively.

**The No Eyebrow Rule.** No kickers, eyebrows or all-caps labels above headings. Headings speak alone.

## Layout

A single page in one centred column: `.wrap` is max 1240px plus a fluid gutter of clamp(20px, 4vw, 40px), and every block shares its left and right edges. Sections are separated by a 1px Line rule and clamp(96px, 12vw, 168px) of vertical padding. Section heads (heading and lead) sit left-aligned, max 820px, with clamp(48px, 6vw, 80px) below.

Content sections use asymmetric two-column grids that collapse to one column at 960px:
- Products: 4/8 split, mirrored for the second product; the copy column is sticky under the nav.
- ML projects: 5/7 split. The figure is sticky beside the list; on phones it sticks above the list.
- Stack: 7/5 split, tools left, projects right (sticky). The wires are hidden below 960px, where highlight states alone carry the links.
- Record: 7/5 split, timeline and education; the wins row is three columns with hairline separators.

The fixed nav is 64px; anchors offset by 72px. The background dot grid is fixed at a 24px pitch.

## Elevation & Depth

Flat by default, with tonal layering (Carbon, then Surface, then Raise) and hairline borders. Shadows are used once, on product frames, to lift real screenshots off the field. The nav gains a translucent carbon background with backdrop blur only after scrolling, for legibility over content.

### Shadow Vocabulary
- **Frame lift** (`box-shadow: 0 40px 80px -40px rgba(0,0,0,.8), 0 12px 24px -12px rgba(0,0,0,.6)`): product screen frames.
- **Widget lift** (`box-shadow: 0 24px 48px -24px rgba(0,0,0,.9)`): the Android widgets inside a frame.
- **Attention halo** (`box-shadow: 0 0 0 4px rgba(245,168,59,.16)` to `5px`): the amber dot of a current or focused item. This is a state marker, not depth.

## Shapes

Two radius families. Everything interactive (buttons, tabs, chips, skill pills, filters, copy button, route arrows) is fully round at 999px, echoing the dots. Containers are softly rounded: frames and figures 16px, certificate thumbnails and in-frame video 12 to 14px. Rows, lists, facts and timelines are not boxed at all; they are divided by 1px Line hairlines. Dots are the recurring silhouette: nav markers (5px), row markers (8px), project markers (9px), timeline nodes (11px).

## Components

### Buttons
- **Shape:** fully round (999px), 48px tall, 22px horizontal padding, 600 weight, `wdth` 104.
- **Primary:** Bone fill, Carbon text; hover goes to pure white.
- **Secondary:** transparent with a Line Strong border and Bone text; hover borders in Dim.
- **Hover / Press:** lift 2px and widen to `wdth` 116; press returns to 0 and scales to 0.98.

### Text links
Bone text with an underline that draws from left to right on hover. External links carry a small up-right arrow that nudges diagonally; their underline is Amber.

### Tabs (product screen viewer)
A rounded rail with a Surface-tinted background and a hairline border. Tabs are 40px pills in Dim; the selected tab is Bone fill with Carbon text. Switching wipes the new screen in from the right (clip-path, 0.7s) while an amber scan line sweeps across. Arrow keys, Home and End move between tabs.

### Chips and skill pills
- **Chip:** 28px, Line Strong border, Dim text. Used for stack lists inside ML rows.
- **Skill pill:** 40px, Carbon background (so wires pass behind), brand icon at 16px. States: `on` (Amber border, a faint amber wash, `wdth` 114), `linked` (Teal border), `off` (Faint text, Line border).

### Frames and figures
Surface background, Line Strong border (Line for figures), 16px radius, 16:10 for screens and 4:3 for figures (16:7 on phones). Figures are 400×300 SVGs drawn in the field's language: dots, curved lines that draw on with `pathLength=1`, travellers moving along paths, labels at 11px Mona Sans.

### Rows (ML index, contact routes, facts, education)
Unboxed, hairline-divided. A selected ML row widens its name, lights its dot in Amber and its domain in Lime, and opens its detail with a grid-row transition. A contact route widens on hover, draws a heat-gradient underline, and turns its round arrow button Bone and rotates it by 45 degrees.

### Navigation
A 64px fixed bar: the mark and name on the left, section links in the centre, the CV button on the right. Each link has a 5px dot that turns Amber with a halo for the section in view. Below 960px, links collapse into a full-screen sheet that wipes down with large 1.75rem links.

### The attention field (signature)
A canvas behind the hero: a 24px dot grid at 9 to 19% Bone. On load it denoises over 2.2s from a gaussian scatter into the grid, with a mono counter from `t = 1000` to 0. The query (pointer, or a slow drift when idle) weights dots by `exp(-d²/2σ²)` with σ = 120px, colours them by the heat ramp, and draws curved lines to the top 7 dots by proximity times a slowly drifting key match. Behind the rest of the page, a fixed CSS layer heats the background dots under the pointer at 40% opacity.

### The stack wires (signature)
An SVG overlay draws a cubic curve from each tool to each project that used it (or the reverse). Each curve has a gradient from Teal at the source to Amber at the target and draws on in 0.9s, staggered by 50ms. Before the visitor touches it, the graph cycles through example tools every 2.8s.

## Do's and Don'ts

### Do:
- **Do** keep colour tied to weight: amber for focus and the current item, teal for linked items, lime and pollen for measured results.
- **Do** show real product screens in frames. Real screens are the imagery.
- **Do** answer the visitor's action with motion: widen type on hover, draw lines on selection, wipe screens on tab change.
- **Do** keep content visible without motion. Under `prefers-reduced-motion`, the field renders settled, figures render drawn, and travellers are removed.
- **Do** keep every interactive target at least 40 to 48px tall, with the 2px amber focus ring at a 3px offset.

### Don't:
- **Don't** use gradient text, glowing card borders, glassmorphism as decoration, or emoji as icons.
- **Don't** put an eyebrow, kicker or all-caps label above a heading, or number sections that are not a sequence.
- **Don't** fade in sections or cards on scroll. The hero entrance is the one orchestrated moment; the timeline's scroll-linked fill is the only scroll-driven motion.
- **Don't** use JetBrains Mono for labels or as a technical costume. It is for code and live measurements only.
- **Don't** add claims without a source: no invented stats, testimonials, client logos or counts.
- **Don't** introduce a second accent hue outside the heat ramp.
