---
name: Open Medford
description: The Fells Trailhead world for the Open Medford homepage. A wood-framed trail kiosk on a contour-map ground, with one painted blaze per tool.
colors:
  ground: "#cfdcc0"
  ground-deep: "#bccdab"
  contour: "#8a6a3c"
  wood: "#5a3b22"
  wood-dark: "#3d2714"
  routed: "#f4efe6"
  ink: "#1d2a1f"
  ink-soft: "#3c4a37"
  red: "#d8261c"
  red-dark: "#a81b13"
  b-white: "#fbfaf6"
  b-blue: "#2a6fdb"
  b-orange: "#f07c1b"
  b-yellow: "#f2c230"
  b-green: "#2f8a3c"
  b-black: "#1d2a1f"
typography:
  display:
    fontFamily: "\"Avenir Next Condensed\", \"Arial Narrow\", Bahnschrift, \"Roboto Condensed\", \"Helvetica Neue\", sans-serif-condensed, system-ui, sans-serif"
    fontSize: "clamp(46px, min(5.2vw, 7.4svh), 82px)"
    fontWeight: 800
    lineHeight: 0.92
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "\"Avenir Next Condensed\", \"Arial Narrow\", Bahnschrift, \"Roboto Condensed\", \"Helvetica Neue\", sans-serif-condensed, system-ui, sans-serif"
    fontSize: "clamp(34px, 3.6vw, 54px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
  title:
    fontFamily: "\"Avenir Next Condensed\", \"Arial Narrow\", Bahnschrift, \"Roboto Condensed\", \"Helvetica Neue\", sans-serif-condensed, system-ui, sans-serif"
    fontSize: "clamp(21px, 1.8vw, 25px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.03em"
  action:
    fontFamily: "\"Avenir Next Condensed\", \"Arial Narrow\", Bahnschrift, \"Roboto Condensed\", \"Helvetica Neue\", sans-serif-condensed, system-ui, sans-serif"
    fontSize: "clamp(22px, 2vw, 28px)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "0.03em"
  trail:
    fontFamily: "\"Avenir Next Condensed\", \"Arial Narrow\", Bahnschrift, \"Roboto Condensed\", \"Helvetica Neue\", sans-serif-condensed, system-ui, sans-serif"
    fontSize: "clamp(17px, 1.45vw, 20px)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "0.03em"
  body:
    fontFamily: "Georgia, \"Iowan Old Style\", \"Times New Roman\", serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "\"Avenir Next Condensed\", \"Arial Narrow\", Bahnschrift, \"Roboto Condensed\", \"Helvetica Neue\", sans-serif-condensed, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.02em"
  column-head:
    fontFamily: "\"Avenir Next Condensed\", \"Arial Narrow\", Bahnschrift, \"Roboto Condensed\", \"Helvetica Neue\", sans-serif-condensed, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.06em"
rounded:
  code: "3px"
  kiosk: "6px"
  marker: "50%"
spacing:
  frame: "clamp(8px, 1vw, 14px)"
  pad: "clamp(18px, 2vw, 28px)"
  section: "clamp(48px, 6vw, 88px)"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    typography: "{typography.action}"
    padding: "14px 20px"
  button-primary-hover:
    backgroundColor: "{colors.red-dark}"
    textColor: "#ffffff"
  kiosk-bar:
    backgroundColor: "{colors.wood}"
    textColor: "{colors.routed}"
    padding: "10px clamp(18px, 2vw, 28px) 14px"
  trail-row:
    textColor: "{colors.ink}"
    typography: "{typography.trail}"
    padding: "7px 4px 7px 0"
  trail-row-hover:
    backgroundColor: "#ffffff40"
    textColor: "{colors.ink}"
  blaze:
    width: "14px"
    height: "24px"
  finger-post:
    backgroundColor: "{colors.wood}"
    textColor: "{colors.routed}"
    padding: "13px 26px 13px 16px"
  finger-post-hover:
    backgroundColor: "{colors.wood-dark}"
    textColor: "{colors.b-yellow}"
  notice:
    backgroundColor: "{colors.b-white}"
    textColor: "{colors.ink}"
    padding: "clamp(22px, 3vw, 40px)"
  here-marker:
    backgroundColor: "{colors.red}"
    rounded: "{rounded.marker}"
    size: "34px"
  record-tag:
    backgroundColor: "{colors.b-yellow}"
    textColor: "{colors.ink}"
    padding: "1px 8px"
---

# Design System: Open Medford

## Overview

**Creative North Star: "The Fells Trailhead"**

Scope: this is the system for the Open Medford homepage (`index.html`, styled by `home/trailhead.css`) and the inner pages (Q&A, How it was made, Specs and Contact), which load `home/trailhead.css` then `home/trail-pages.css`: the wood bar across the top and the page on a cream sheet in a wood frame. `home/style.css` and `home/DESIGN.md` now serve only the superseded drafts `index-a.html` and `index-b.html`. The tools (Walk, atlas, parcel map, streets, trees, transit) keep their own styles.

The homepage is a trail kiosk at the edge of the Middlesex Fells. A routed dark-wood frame holds the first viewport. A wood header bar carries the name and the site nav in cream routed capitals. Inside the frame is a map board: the real Walk screenshot with a red You Are Here dot, and beside it a list of trails, each marked by a painted DCR-style blaze. Below the kiosk the page goes on as a sage contour-map ground: finger posts for trailheads, a dotted route of stops for the tools, a framed notice sheet for the records table, and a wood close and footer.

The type is park signage. Condensed uppercase sign lettering does the naming, and Georgia carries the running text. The colour is earthy and quiet (sage, wood, forest ink), with saturated paint only on blazes and one signal red. Density is moderate: generous section padding, tight sign headings and lists you can read at a glance.

**Key Characteristics:**
- Wood frame and wood bars hold content. They are the only heavy surfaces.
- A contour-line SVG ground is drawn as a `data:` image, with no image request.
- Each tool has one blaze colour, used the same way everywhere it appears.
- Red appears only on You Are Here, the primary action and the skip link.
- Sign lettering is uppercase and condensed. Running text is Georgia at 19px.
- There is one moving thing: the You Are Here ping. Blazes respond to hover and focus.

## Colors

The palette is a park sign set: sage map ground, brown wood and contour, forest ink, plus trail paint.

### Primary
- **Trail Signal Red** (`red`): You Are Here (the dot, its ping ring and its label plate), the Start where you are button and the skip link. Nothing else.
- **Signal Red, Pressed** (`red-dark`): Hover state of the primary action and its ring.

### Secondary
- **Routed Wood** (`wood`): The kiosk frame, the header bar, finger posts, the trail-guide and notice frames, the dotted route line, the close section and link underlines. Also the browser `theme-color` and the scrollbar thumb.
- **Wood Heart** (`wood-dark`): The inner frame line, finger post hover, the close section's top edge and the footer.
- **Routed Cream** (`routed`): Lettering cut into wood. Header text, finger post text, the map caption and the close section text.

### Tertiary: the blazes
Each tool keeps one blaze colour. Painted as a vertical rectangle (14 by 24px in trail rows, 16 by 28px on route stops, 8 by 16px on finger posts).
- **White Blaze** (`b-white`): The Walk, and every trailhead finger post, since each one opens the Walk. On light grounds it carries a 1.5px ink outline inset so it stays visible. The same value is the paper of the notice and trail-guide sheets.
- **Blue Blaze** (`b-blue`): 3D atlas.
- **Orange Blaze** (`b-orange`): Parcel map.
- **Yellow Blaze** (`b-yellow`): Transit and live MBTA. Also the highlight colour: text selection, the focus halo, link hover underlines, the current nav item underline, finger post hover text, close links and the City-layer record tag.
- **Green Blaze** (`b-green`): Find a tree.
- **Black Blaze** (`b-black`): Streets. It has the same value as `ink`.

### Neutral
- **Fells Sage** (`ground`): Page ground under the contour lines.
- **Deep Sage** (`ground-deep`): Scrollbar track.
- **Contour Brown** (`contour`): The contour lines of the ground pattern, at 0.26 stroke opacity.
- **Forest Ink** (`ink`): All text on sage and paper. Also the map and screenshot borders, the trail list's top rule, the focus outline and the text caret.
- **Moss Ink** (`ink-soft`): Secondary text, such as trail values, meta lines, column heads and notes.

### Named Rules
**The One Red Rule.** Red marks where you are and what to do first. A second red element on a page makes You Are Here meaningless. The skip link counts: it is the first action on the page.

**The One Blaze Per Trail Rule.** A tool's blaze colour is its identity. Use the same colour in the trail list, on its route stop and anywhere else the tool appears. Never reuse a colour for a different tool. A new tool needs a new DCR blaze colour, not a tint.

**The Paint Is For Marking Rule.** Blaze colours fill blazes and small markers only. Never use them for section backgrounds or large fills. Yellow is the one exception, as the shared highlight.

## Typography

**Display Font:** System condensed sans stack: Avenir Next Condensed, then Arial Narrow, Bahnschrift, Roboto Condensed, Helvetica Neue and the system sans (`--sign`).
**Body Font:** Georgia, then Iowan Old Style and Times New Roman (`--text`).
**Label/Mono Font:** `ui-monospace`, SFMono-Regular, Menlo, for inline identifiers such as `LOC_ID` only.

**Character:** Routed park-sign capitals over a bookish serif. The signs name places and tools. The serif explains them in full sentences.

There are no web fonts. Every face is installed locally, and the CSP has no font source. The sign face therefore varies by platform: Avenir Next Condensed on Apple, Bahnschrift or Arial Narrow on Windows and Roboto Condensed on Android. Design for the narrowest and the widest of these.

### Hierarchy
- **Display** (`display`, uppercase, `text-wrap: balance`): The single homepage headline in the kiosk.
- **Headline** (`headline`, uppercase, balanced): Section titles below the kiosk.
- **Title** (`title`, uppercase): Stop names. The lead route's title grows to `clamp(26px, 2.4vw, 34px)`.
- **Action** (`action`, uppercase): The primary button label. Its explanation sits under it in Georgia 500 at 15px, in sentence case.
- **Trail** (`trail`, uppercase): Trail row names and finger posts. Header nav uses the same face at 600, `clamp(15px, 1.3vw, 19px)`, 0.05em tracking. The site name uses 800, `clamp(22px, 2.1vw, 30px)`, 0.06em.
- **Body** (`body`): Running text. Intros are capped at 62ch, the lead at 40ch (60ch stacked), stop text at 52ch and notes at 80ch. Stop text steps down to 16px with 1.45 line height.
- **Label** (`label`): Meta lines, credits, trail values and the map caption (14px). Use tabular lining numerals (`.num`) wherever counts appear.
- **Column head** (`column-head`, uppercase): Table headers, and on phones the inline data labels at 12px.

### Named Rules
**The Sign Names, Serif Explains Rule.** Uppercase condensed lettering is only for names, headings, actions and labels of two to eight words. Any full sentence is set in Georgia, in sentence case.

**The No Web Fonts Rule.** Never add `@font-face` or a font host. The CSP forbids it, and the world has to read correctly in whatever condensed face the visitor's system has.

## Layout

The kiosk is the first viewport. It is a wood frame (`frame` width, with a margin of `clamp(10px, 2vw, 28px)`) holding the header bar and a two-column board. The map takes `1.45fr` (about 59%) and the side takes `1fr`, with a gap of `clamp(20px, 2vw, 30px)` and `pad` inset. The map stretches to the side column's height, with a minimum of `min(520px, 62svh)`. The display size is clamped to both width and viewport height (`min(5.2vw, 7.4svh)`) so the kiosk fits short screens.

Below the kiosk, content sits in a `min(92%, 1240px)` column, and each section gets `section` vertical padding. Route stops use an auto-fit grid (`minmax(210px, 1fr)`, gaps of 40px by 22px). The lead route is a 7:5 two-column sheet. The side column stacks with 14px gaps. Finger posts wrap in a flex row with gaps of 14px by 16px.

**At 1020px and below** the board becomes one column, and the side's children join the grid directly in this order: headline, map, primary button, lead sentence, named start points, trails. The map becomes a 6:5 image with its caption below it instead of over it. You Are Here moves to 52% from the top. The lead route stacks.

**At 720px and below** the kiosk margin drops to 8px and the bar padding tightens. The dot shrinks to 26px with a 4px ring, and the label to 14px. The records table turns into stacked rows, with each cell prefixed by its column name in column-head lettering.

## Elevation & Depth

Depth comes from built-up material: frame, inset line, sheet. Lighting has no part in it. Shadows are soft and tinted wood-brown, and they sit only under framed objects that would stand on the ground in the world: the kiosk, the trail-guide sheet, the notice and the primary button. Everything else is flat.

### Shadow Vocabulary
- **Kiosk inset and stand** (`box-shadow: inset 0 0 0 2px var(--wood-dark), 0 6px 18px #3d271433`): The kiosk frame. A dark inner routing line and a soft drop.
- **Framed sheet** (`box-shadow: 0 6px 18px #3d271433`): The notice and the lead route.
- **Signal plate** (`box-shadow: 0 3px 8px #3d271440`): The primary action.
- **Marker lift** (`box-shadow: 0 2px 6px #0007`): The You Are Here dot over the map photo.
- **Blaze ring** (`box-shadow: 0 0 0 3px #fff` on hover or focus, `0 0 0 3px var(--ground)` at rest on route stops): Separates a blaze from what it sits on.

### Named Rules
**The Things On The Ground Rule.** Only an object that would physically stand at a trailhead (the kiosk, a posted sheet or a sign plate) gets a drop shadow. Rows, links, posts and section bands stay flat.

## Shapes

The shapes are rectangles cut from wood and paint. The kiosk has a slight 6px radius, as does the mark tile. Sheets, bars, the button, blazes and screenshots are square-cornered. Circles are reserved for You Are Here: the dot, its ping ring and the ring glyph on the primary button. Finger posts are rectangles with an arrow point cut by `clip-path` (14px deep). Screenshots have a 3px ink border (2px on stops), like a photo mounted on the board. The route is a 5px dotted wood line.

## Components

### Kiosk
A board that frames the first viewport. It has a `frame`-wide wood border with a 6px radius, the inset routing line and a soft drop. Its header bar is solid wood, with the mark and name on the left and the uppercase nav on the right. Nav links are cream and turn yellow on hover. The current page gets a yellow underline. The bar wraps on narrow screens.

### Map with You Are Here (signature)
- **Map:** The real Walk screenshot, `object-fit: cover`, in a 3px ink border. The whole image links into the Walk, but it is hidden from assistive technology so there is only one link to read out. The caption sits in an ink plate at 85% opacity with cream label text and carries the illustration notice and the required credits.
- **Marker:** A 34px red dot with a 5px white ring and a lift shadow, above a red label plate reading "You are here" in uppercase sign lettering. The marker is a real link to `walk/#here`. The dot scales to 1.08 on hover.
- **Ping:** One ring on the dot (`::after`, 4px red border, inset -15px) grows from 0.4x to 1.9x scale and fades out. Each pulse takes 2.4s on `cubic-bezier(.16, 1, .3, 1)`, starts after a 0.6s delay and runs 3 times, then stops for good. This is the page's only autonomous motion.

### Buttons
- **Shape:** Square-cornered red plate with a signal plate shadow.
- **Primary (Start where you are):** Red fill, white action lettering, 14px by 20px padding and a 16px gap. It leads with a ring glyph, a 26px white circle with a 6px red border and a white halo that echoes You Are Here. Under the label is a Georgia line in sentence case explaining the location use.
- **Hover / Focus:** The fill and ring border change to `red-dark` over 0.2s. Focus uses the global ring.
- There is one primary action per view. Secondary routes are text links or finger posts, not buttons.

### Trail rows
The kiosk's tool list. It has a 3px ink top rule and 1.5px rules between rows at 33% ink. Each row is a three-column grid: an 18px blaze slot, an uppercase trail name, and a right-aligned value in label lettering that gives a real count and its source. On hover or focus the row lightens (`#ffffff40`) and its blaze stretches to 1.25x height with a white ring, over 0.25s on the expo-out curve. The last row, All trails, uses an inline SVG down arrow in the blaze slot, drawn in `currentColor` with square caps.

### Finger posts
Trailhead links. Wood plates with an arrow point, cream trail lettering, a small white blaze and padding of 13px, 26px on the pointed end, 16px on the other. On hover or focus the wood darkens and the text turns yellow over 0.2s.

### Route and stops
The trail guide. The lead stop is a paper sheet (`b-white`) in a `frame`-wide wood border with the framed sheet shadow. It holds a 7:5 grid of screenshot and text, with a blaze beside the title. The other stops hang from a 5px dotted wood top line. Each stop's blaze rides on that line (16 by 28px, offset -19px, with a ground-coloured ring), followed by the title, a 7:5 cropped screenshot, Georgia text, credits in label lettering, and uppercase links pinned to the bottom.

### Notice
The records sheet. Paper (`b-white`) in a `frame`-wide wood border with the framed sheet shadow and `clamp(22px, 3vw, 40px)` padding. It holds a full-width table with an uppercase caption, column-head lettering, 1.5px rules at 19% ink and counts in 800-weight sign lettering with small uppercase units. City of Medford GIS content is flagged by a yellow record tag (13px sign lettering at 600, 1px by 8px padding).

### Close and footer
"Found a wrong blaze?" is a wood band with a wood-dark top edge, a white heading, cream text and yellow links. The footer is wood-dark with `#e6dccb` text, white links underlined in yellow, the Open Cambridge credit, the not-a-City-site statement and the required credits.

### Links and focus
Running links are ink, with a 2px wood underline offset 0.2em. On hover the underline turns yellow and thickens to 5px. The global focus ring is a 3px ink outline offset 3px with a 6px yellow halo, and it applies everywhere. Text selection is yellow on ink. A red skip link to `#main` slides in on focus.

### Motion
Motion is limited to state feedback and the one ping. State transitions take 0.2 to 0.25s. Blaze transforms use `cubic-bezier(.16, 1, .3, 1)`. Under `prefers-reduced-motion: reduce`, every animation and transition is removed, the ping included, and the page is fully static.

### Browser surface
`theme-color` is wood (`#5a3b22`), so the phone browser chrome continues the header bar. The scrollbar is wood on deep sage. The caret is ink. The favicon is the existing mark (`home/mark.svg`). The page sets `-webkit-text-size-adjust: 100%`.

## Do's and Don'ts

### Do:
- **Do** keep the page inside its CSP: `default-src 'none'; style-src 'self'; img-src 'self' data:`. That means no scripts, no inline styles, no web fonts and no request to another host. Ground textures go in the stylesheet as `data:` SVG.
- **Do** show the place first. The kiosk's map must be a real screenshot of the Walk, never generated imagery.
- **Do** carry the required credits wherever their data is pictured: "© OpenStreetMap contributors" and "City of Medford GIS: reuse terms unconfirmed". Add MassGIS for structures, credit Open Cambridge in the footer and state that this is not a City of Medford site.
- **Do** label illustration where it appears, as the map caption does.
- **Do** give every trail row a real count or scope with its source, in tabular numerals.
- **Do** mark every tool with its one blaze colour, and outline the white blaze on light grounds.
- **Do** keep the You Are Here ping to a few pulses that then stop, and drop it under reduced motion.

### Don't:
- **Don't** use red for anything other than You Are Here, the primary action and the skip link.
- **Don't** give two tools the same blaze colour, or give one tool two colours.
- **Don't** set full sentences in the uppercase sign lettering.
- **Don't** add `@font-face`, a font CDN or any cross-host fetch, including live MBTA counts on this page.
- **Don't** break the hero into a split layout with a row of equal tool cards. Tools are trails with blazes, and the stops below are a route.
- **Don't** add drop shadows to rows, links or section bands. Only framed objects that would stand at a trailhead get one.
- **Don't** add extra autonomous motion. Hover and focus feedback is fine, but the ping is the only thing that moves on its own.
- **Don't** load `home/style.css` on any live page.
