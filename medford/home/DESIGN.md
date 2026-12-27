# Open Medford site design

The look of the Open Medford site shell: the home page, Contact, Specs, the How it was made header and any new page that sits beside them. This guide is drawn from what is shipped, mainly [style.css](style.css), so when the two disagree, the CSS wins and this file should be fixed. The tools inherited from Open Cambridge (the atlas, map, Walk, streets, transit and trees) keep their own styles and are not covered here.

The Cambridge root has its own `DESIGN.md`. That file is the zoning-study note, not a style guide.

## Character

A civic records site that reads like a well-made public notice: warm paper, dark ink and one teal for action. It is plain on purpose. The pictures of Medford (the Walk, the atlas) carry the colour, so the chrome around them stays quiet. Every number and claim names its source. Nothing is decorative for its own sake.

## Colour

All colours are custom properties on `:root` in `style.css`. Use the variables, not raw hex values.

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#f6f1e4` | Page background, and the browser `theme-color` |
| `--card` | `#fffdf6` | Raised bands and cards: records, sources, forms |
| `--ink` | `#263752` | Text, headings, the primary button, the dark closing band |
| `--quiet` | `#55627a` | Captions, notes, ledes, table headers |
| `--teal` | `#176e7b` | Links and hover on buttons. The only action colour |
| `--rust` | `#c4521f` | Kickers, big statistics, the focus ring, form errors |
| `--sun` | `#f2c48d` | The secondary button, and links on the dark band |
| `--line` | `#26375230` | Hairlines: header rule, band edges, table rows |

The mark ([mark.svg](mark.svg)) adds two roof oranges (`#ec9b62` and `#d9713f`) and a river blue (`#a9cbd8`) on an ink tile. Those colours belong to the mark, not to the interface.

Rules:
- Teal means "you can click this". Don't use it for decoration.
- Rust is for emphasis and errors. It measures 4.07:1 against paper, which passes WCAG AA only for large text (19 px bold or 24 px regular). The 16 px kicker currently falls short. Prefer the statistic sizes, or darken the token if small rust text is needed.
- One dark band (`.next`, ink background) at most per page, as a closing call to action.
- The warm paper background is the site's deliberate choice, so design hooks that flag a "cream palette" are suppressed for these pages in `.impeccable/config.json`.

## Type

One family: the system UI stack, `system-ui,-apple-system,"Segoe UI",Roboto,sans-serif`. No web fonts, so pages load fast with nothing to fetch. Code uses `ui-monospace,SFMono-Regular,Menlo,monospace` on a faint ink tint.

| Role | Size / weight | Notes |
| --- | --- | --- |
| h1 | `clamp(44px,5.4vw,76px)`, 750, line height 1 | Tracking −0.025em, `text-wrap:balance`. One per page |
| h2 | `clamp(32px,3.4vw,48px)`, 750, line height 1.05 | Tracking −0.02em |
| h3 | 22 px, 700 | Tracking −0.01em |
| Statistic | `clamp(34px,3.2vw,46px)`, 750, rust | In `.grid strong` |
| Kicker | 16 px, 650, rust | A short label above an h1 |
| Body | 18 px, 400, line height 1.5 | Paragraphs are capped at 62ch |
| Small | 14–16.5 px | Captions, table cells, nav, footer |

The story page (How it was made) is the one exception. It is a long read, so it uses a serif body (`ui-serif, Georgia`) under the standard site header.

## Layout

- `.wrap` holds content to `min(90%, 1240px)`, or `min(92%, 620px)` below 760 px.
- Sections breathe with `clamp()` padding, about 36–72 px top and bottom. Bands alternate paper and card, separated by `--line` hairlines.
- The opening is a two-column grid (5fr text, 6fr picture). It collapses to one column at 760 px. The statistics grid goes from 4 columns to 2 at 980 px.
- The radius is 8 px for buttons and inputs, and 12 px for cards, screenshots and forms. Screenshots get a soft shadow: `0 2px 14px #26375226`.

## Header and navigation

Every shell page starts with the same header: the mark plus "Open Medford" (26 px, 750) linking home on the left, and the nav on the right. Nav links are 16 px semibold teal with no underline. They underline on hover, and the current page gets `aria-current="page"` (ink and underlined). The nav wraps and is left-aligned on phones.

The order is **Walk · How it was made · Specs · Contact · GitHub**. The home page puts its in-page anchors (Records, Views, Sources) first. Use relative links so `medford/check_pages.py` can verify them.

## Components

- **Buttons (`.go`):** an ink fill with paper text, 14×20 px padding, 8 px radius and an arrow in the label ("Explore the 3D atlas →"). Hover turns teal. `.go.quiet` is the secondary style: a sun fill with ink text. At most two per group.
- **Links:** teal, semibold, with a 1 px underline offset 0.18em. Hover turns ink.
- **Focus:** a 3 px rust outline, offset 3 px, on every focusable element. Never remove it.
- **Figures:** the image comes first, then a 14 px `--quiet` caption that names the place and the source of anything shown.
- **Forms (see `../contact/`):** labels above fields, 650 weight. "optional" is in quiet type beside the label. Fields are white with a `#26375255` border and 8 px radius. Errors set `aria-invalid` (a rust border) and a sentence in the live status line. A hidden honeypot field, never a CAPTCHA.
- **Tables:** uppercase 13 px quiet headers and hairline rows. Wrap them in `.table` so they scroll sideways on phones. Hide low-value columns under 760 px rather than squashing them.
- **Badges:** `.city` (lavender) marks City of Medford GIS data, whose reuse terms are unconfirmed. `.soon` (a rust outline pill) marks a planned view.

## Content rules

- Plain words and short sentences. No em dashes in page copy.
- Every number comes from a command in the repository, and `medford/check_pages.py --docs` checks it.
- Separate records from illustration. Say where a picture came from and what in it is invented.
- Credit sources on the page: MassGIS, City of Medford GIS (reuse terms unconfirmed), OpenStreetMap contributors (ODbL), USGS 3DEP, MBTA.
- The footer says that the City of Medford and MassGIS did not produce or endorse the site, and links Open Cambridge and the GitHub repository.

## Pages built on this

| Page | File | Notes |
| --- | --- | --- |
| Home | `../index.html` | The full system |
| Contact | `../contact/` | Form styles in `contact.css` |
| Specs | `../specs/` | Site header above an iframe of the Spek viewer. `build.py` recolours Spek with these tokens |
| How it was made | `../how-it-was-made/` | Site header with its own inline copy of the nav styles, and a serif body |
| Gauntlet record | `../walk/gauntlet/` | Its own neutral style, with a breadcrumb back to the site |
