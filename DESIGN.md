---
name: 'Luiz Felipe Ramos — Technical Specification Folio'
description: 'An architectural patent-sheet design system pairing crisp architectural bond paper, india-ink hairlines, carmine technical annotations, upright Cinzel display titling, Work Sans body copy, and JetBrains Mono reference numerals.'
colors:
  carmine-annotation: '#b31a1a'
  carmine-strong: '#921414'
  on-carmine: '#f5f6f7'
  carmine-soft: 'rgba(179, 26, 26, 0.075)'
  carmine-border: 'rgba(179, 26, 26, 0.42)'
  paper-bond: '#f5f6f7'
  paper-raised: '#ffffff'
  paper-subtle: '#ebedf0'
  paper-margin: '#eff1f3'
  india-ink: '#141517'
  ink-secondary: '#343840'
  ink-muted: '#505660'
  rule-fine: '#b8bdc5'
  rule-soft: 'rgba(20, 21, 23, 0.16)'
  hatch-stroke: 'rgba(20, 21, 23, 0.16)'
  selection-bg: 'rgba(179, 26, 26, 0.18)'
  dark-carmine: '#f26b6b'
  dark-carmine-strong: '#ff8585'
  dark-on-carmine: '#101318'
  dark-carmine-soft: 'rgba(242, 107, 107, 0.12)'
  dark-carmine-border: 'rgba(242, 107, 107, 0.52)'
  dark-paper-slate: '#101318'
  dark-paper-raised: '#161b23'
  dark-paper-subtle: '#1d2430'
  dark-paper-margin: '#13171e'
  dark-chalk-ink: '#f0ece2'
  dark-ink-secondary: '#cfc9bc'
  dark-ink-muted: '#a6a196'
  dark-rule: '#ded9cc'
  dark-rule-fine: '#3b4453'
  dark-rule-soft: 'rgba(240, 236, 226, 0.16)'
  dark-hatch-stroke: 'rgba(240, 236, 226, 0.18)'
  dark-selection-bg: 'rgba(242, 107, 107, 0.24)'
typography:
  display:
    fontFamily: "'Cinzel', Georgia, serif"
    fontSize: 'clamp(2.35rem, 3.8vw, 3.55rem)'
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: '0.03em'
  headline:
    fontFamily: "'Cinzel', Georgia, serif"
    fontSize: 'clamp(1.7rem, 2.6vw, 2.35rem)'
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: '0.025em'
  title:
    fontFamily: "'Cinzel', Georgia, serif"
    fontSize: '1.45rem'
    fontWeight: 600
    lineHeight: 1.18
    letterSpacing: '0.015em'
  body:
    fontFamily: "'Work Sans', system-ui, -apple-system, sans-serif"
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: '0em'
  label:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: '0.75rem'
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: '0.05em'
rounded:
  none: '0px'
  full: '50%'
spacing:
  xs: '4px'
  sm: '8px'
  md: '16px'
  lg: '24px'
  xl: '36px'
  2xl: '56px'
components:
  button-primary:
    backgroundColor: '{colors.india-ink}'
    textColor: '{colors.paper-bond}'
    typography: '{typography.body}'
    rounded: '{rounded.none}'
    padding: '0.65rem 1.2rem'
    height: '44px'
  button-primary-hover:
    backgroundColor: '{colors.carmine-annotation}'
    textColor: '{colors.on-carmine}'
  button-secondary:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.india-ink}'
    typography: '{typography.body}'
    rounded: '{rounded.none}'
    padding: '0.65rem 1.2rem'
    height: '44px'
  button-secondary-hover:
    backgroundColor: '{colors.carmine-soft}'
    textColor: '{colors.carmine-annotation}'
  theme-toggle:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.india-ink}'
    typography: '{typography.body}'
    rounded: '{rounded.none}'
    padding: '0 0.85rem'
    height: '44px'
  nav-link:
    backgroundColor: 'transparent'
    textColor: '{colors.ink-secondary}'
    typography: '{typography.body}'
    rounded: '{rounded.none}'
    padding: '0.5rem 0.95rem'
    height: '44px'
  nav-link-active:
    textColor: '{colors.carmine-annotation}'
  tag-tech:
    backgroundColor: '{colors.paper-subtle}'
    textColor: '{colors.india-ink}'
    typography: '{typography.label}'
    rounded: '{rounded.none}'
    padding: '0.28rem 0.6rem'
  plate-card:
    backgroundColor: '{colors.paper-raised}'
    textColor: '{colors.india-ink}'
    rounded: '{rounded.none}'
    padding: '1.35rem 1.45rem 1.45rem'
  numeral-tab:
    backgroundColor: '{colors.paper-bond}'
    textColor: '{colors.ink-secondary}'
    typography: '{typography.label}'
    rounded: '{rounded.none}'
    padding: '0.55rem 0.75rem'
    height: '48px'
  numeral-tab-active:
    backgroundColor: '{colors.carmine-soft}'
    textColor: '{colors.carmine-annotation}'
---

# Design System: Luiz Felipe Ramos — Technical Specification Folio

## Overview

**Creative North Star: "The Technical Specification Folio"**

This design system models a software engineer's portfolio after an archival utility patent drawing and engineering specification sheet. Every section sits inside a single continuous double-ruled folio frame where shipped software, production institutional work, and architectural schematics are cataloged as numbered figures (`FIG. 01`–`FIG. 08`) with crisp india-ink hairlines, 45° diagonal section hatching, crosshair registration marks, and selective carmine annotation ink.

The aesthetic is high-contrast, structurally disciplined, and completely flat—prioritizing legible artifacts and verifiable proof over ornamental chrome. In light mode, cool architectural bond paper pairs with dense india ink and vermilion-carmine callouts; in dark mode, the sheet inverts into a deep slate-ink drafting surface with warm chalk lettering and luminous coral-carmine annotations. Both themes are initialized before first paint via an inline anti-FOUC script and persisted under `localStorage` (`portfolio-theme`).

The system explicitly rejects dark-purple or neon developer portfolio clichés, fake macOS window chrome, decorative corner glows, ambient background grids, skill percentage bars, and inflated marketing copy.

**Key Characteristics:**

- **Patent-sheet framing:** One outer double-ruled border enclosing ruled sections, numbered plates, witness margins, and crosshair registration marks.
- **Single chromatic voice:** Strictly monochromatic paper and ink punctuated by carmine red exclusively for active callouts, leader lines, registration emphasis, and interactive accents.
- **Zero-shadow flat depth:** Hierarchy comes from `1px` and `1.5px` structural rules, four-step paper tonality, inset double-rule controls, and 45° SVG hatching—never drop shadows or blur.
- **Bipolar light/dark parity:** Native light and dark custom-property tokens drive every HTML surface and inline SVG schematic with WCAG AA contrast across both modes.
- **Artifacts over chrome:** Real screenshots, native vector schematics, and cross-linked code proofs lead every plate; non-clickable private-code statuses stay visually distinct from action buttons.

## Colors

A disciplined architectural monochrome palette—cool bond paper and india ink in light mode, deep slate drafting paper and warm chalk in dark mode—punctuated by a single carmine annotation accent.

### Primary

- **Carmine Annotation** (`--carmine`, light: `#b31a1a` / dark: `#f26b6b`): The system's sole chromatic accent. Used for display surname emphasis, active navigation underlines, `FIG.` figure codes, active exploded-view leader lines and callout circles, proof links, focus outlines, and hover states.
- **Carmine Strong** (`--carmine-strong`, light: `#921414` / dark: `#ff8585`): Deepened (light) or brightened (dark) carmine reserve for high-emphasis interactive contrast when stronger separation from `--carmine` is required.
- **On-Carmine Ink** (`--on-carmine`, light: `#f5f6f7` / dark: `#101318`): High-contrast foreground token paired with solid `--carmine` fills on hovered primary plate buttons and active `FIG. 01` SVG callout numerals, maintaining `>=6.28:1` WCAG AA contrast in both themes.
- **Carmine Soft Wash** (`--carmine-soft`, light: `rgba(179, 26, 26, 0.075)` / dark: `rgba(242, 107, 107, 0.12)`): Subtle translucent tint applied to selected numeral tabs, toggled assembly controls, and hovered secondary buttons.
- **Carmine Border** (`--carmine-border`, light: `rgba(179, 26, 26, 0.42)` / dark: `rgba(242, 107, 107, 0.52)`): Semi-transparent accent stroke for restrained annotation boundaries.
- **Selection Tint** (`--selection-bg`, light: `rgba(179, 26, 26, 0.18)` / dark: `rgba(242, 107, 107, 0.24)`): Text selection highlight paired with `--ink` text.

### Neutral

- **Architectural Bond Paper / Slate Drafting Surface** (`--paper`, light: `#f5f6f7` / dark: `#101318`): Base canvas for the viewport, outer folio sheet, sticky header, SVG schematic backdrops, and collapsed disclosure drawers.
- **Raised Sheet Surface** (`--paper-raised`, light: `#ffffff` / dark: `#161b23`): Primary surface for project plate cards, the interactive `FIG. 01` stage, the production dossier, stack matrix cells, secondary buttons, and SVG component boxes.
- **Subtle Tinted Surface** (`--paper-subtle`, light: `#ebedf0` / dark: `#1d2430`): Low-contrast recessed fill for technology tags, hovered tab cells, and image frame loading backdrops.
- **Witness Margin Paper** (`--paper-margin`, light: `#eff1f3` / dark: `#13171e`): Distinct margin tone used on the left witness rail, plate figure title bars, and footer contact band.
- **India Ink / Warm Chalk Ink** (`--ink`, light: `#141517` / dark: `#f0ece2`): Primary high-contrast ink for display titles, headings, primary button fill, SVG titles, and body emphasis.
- **Secondary Ink** (`--ink-secondary`, light: `#343840` / dark: `#cfc9bc`): Long-form body prose, lede copy, project descriptions, timeline notes, and inactive navigation links.
- **Muted Ink** (`--ink-muted`, light: `#505660` / dark: `#a6a196`): Metadata labels, figure sources, context lines, sheet codes, inactive SVG leaders, and private-code notices—tuned to maintain WCAG AA (`>=4.5:1`) readability on both `--paper` and `--paper-raised`.
- **Structural Rule** (`--rule`, light: `#141517` / dark: `#ded9cc`): Heavy `1.5px` ink rules framing the outer folio sheet, major section dividers, card borders, buttons, and the stack matrix.
- **Fine Hairline Rule** (`--rule-fine`, light: `#b8bdc5` / dark: `#3b4453`): Secondary `1px` internal partitions for header cells, witness margins, card media bars, tag outlines, disclosure dividers, and SVG dashed axes.
- **Soft Rule & Hatching Stroke** (`--rule-soft`: `rgba(20, 21, 23, 0.16)` / `rgba(240, 236, 226, 0.16)`; `--hatch-stroke`: `rgba(20, 21, 23, 0.16)` / `rgba(240, 236, 226, 0.18)`): Translucent drafting strokes for subtle dividers and 45° SVG cross-hatching lines.

### Named Rules

**The Carmine Annotation Rule.** Carmine (`--carmine`) acts like an engineer's red checking pencil—never as a background flood for large surfaces. Keep it restricted to active callouts, leader lines, figure numbers, focus rings, and interactive hover/selected states so its signal remains unmistakable.

**The Polarity Parity Rule.** Every surface, border, foreground ink, and inline SVG primitive must bind exclusively to CSS custom properties defined on `[data-theme='light']` and `[data-theme='dark']` (including `--on-carmine` for text on solid carmine fills), guaranteeing WCAG AA contrast (`>=4.5:1` for normal text, `>=6.28:1` on carmine fills, and `>=3:1` for large text and UI boundaries) in both themes.

## Typography

**Display Font:** `Cinzel` (with `Georgia, serif` fallback; variable WOFF2 weights `500–700`, `latin` and `latin-ext`, self-hosted in `src/styles/fonts.css`)
**Body Font:** `Work Sans` (with `system-ui, -apple-system, sans-serif` fallback; variable WOFF2 weights `400–700`, `latin` and `latin-ext`)
**Label/Mono Font:** `JetBrains Mono` (with `ui-monospace, SFMono-Regular, monospace` fallback; variable WOFF2 weights `400–600`, `latin` and `latin-ext`)

**Character:** Monumental, upright engraved patent titles in `Cinzel` anchor the architectural authority of the sheet, while neutral geometric-humanist `Work Sans` carries clear Portuguese engineering prose and `JetBrains Mono` locks all reference numerals, figure codes, and technical metadata into crisp tabular alignment.

### Hierarchy

- **Display** (`Cinzel`, weight `600`, `clamp(2.35rem, 3.8vw, 3.55rem)`, line-height `1.06`, letter-spacing `0.03em`, uppercase, `text-wrap: balance`): Hero author title (`h1`), scaling down to `1.85rem` (`line-height: 1.08`) at `<=820px`.
- **Headline** (`Cinzel`, weight `600`, `clamp(1.7rem, 2.6vw, 2.35rem)`, line-height `1.12`, letter-spacing `0.025em`, uppercase, `text-wrap: balance`): Primary section headings (`h2`) and footer contact CTA (`clamp(1.9rem, 3vw, 2.6rem)`, line-height `1.08`).
- **Title** (`Cinzel`, weight `600`, `1.25rem–1.7rem`, line-height `1.16–1.18`, letter-spacing `0.015em–0.02em`, `text-wrap: balance`): Project plate titles (`1.45rem` featured, `1.25rem` secondary), secondary subsection header (`clamp(1.35rem, 2vw, 1.7rem)`), production dossier heading (`1.5rem`), and stack matrix headings (`1.35rem`). Timeline row headings use `Work Sans` bold (`1.125rem`, weight `700`, line-height `1.3`) to distinguish chronological entries from numbered figure plates.
- **Body** (`Work Sans`, weight `400`, `1rem` base / `1.0625rem` hero lede / `0.92rem–0.95rem` card and dossier prose, line-height `1.55–1.62`, `text-wrap: pretty`): Explanatory prose constrained to `54ch–62ch` max-width for effortless reading rhythm.
- **Label / Technical Mono** (`JetBrains Mono`, weight `500–600`, `0.75rem–0.84rem`, letter-spacing `0.04em–0.07em`, `font-variant-numeric: tabular-nums`): Strictly reserved for figure codes (`FIG. 01`–`FIG. 08`), sheet IDs (`FOLHA 01 · UTFPR`), witness rail keys, reference numerals (`10`, `20`, `30`, `40`), technology tags, disclosure summaries, statuses, and SVG technical annotations (`12px–13.5px`).

### Named Rules

**The Upright Patent Titling Rule.** Set all `Cinzel` display and headline typography strictly upright with subtle positive tracking (`0.015em–0.03em`); never italicize `Cinzel`, and never drop below weight `600` for headings.

**The No-Eyebrow Rule.** Section headers never stack decorative eyebrow pills or kicker labels above `h2`. Instead, architectural sheet codes (`FIG. 02 · FIG. 05`, `ESPECIFICAÇÃO · HISTÓRICO`, `REFERÊNCIA CRUZADA`) sit inline on the opposite edge beside a circular crosshair registration mark.

**The Mono-for-Metadata Rule.** Reserve `JetBrains Mono` strictly for reference numerals, figure labels, coordinates, stack tags, dates/statuses, and technical spec triggers—never for multi-sentence body paragraphs.

## Layout

The entire application occupies a centered architectural drawing sheet (`max-width: 1440px`, `16px` outer viewport margin on desktop, `8px` at `<=820px`) enclosed by a continuous double-ruled border. Every major section is separated horizontally by a `1.5px solid var(--rule)` line, with `3.5rem 2.5rem` (`56px 40px`) internal section padding on desktop tightening to `2.25rem 1rem` (`36px 16px`) on mobile.

### Structural Grids & Responsive Behavior

- **Header (`<=1440px` → `<=820px`):** Sticky 3-column grid (`auto 1fr auto`: brand cell, centered 4-link scroll-spy nav, meta cell with sheet code and theme toggle). At `<=1180px`, the sheet ID hides to protect breathing room. At `<=820px`, it reflows into a 2-row grid (`1fr auto`, brand spanning full top row, nav on bottom-left, theme toggle on bottom-right) preserving strict DOM-to-visual tab order. At `<=480px`, the theme toggle collapses to its `44×44px` icon button.
- **Hero Specification Sheet (`FIG. 01`):** Three-column drafting sheet (`184px` left witness margin rail, `minmax(0, 1.02fr)` claim column with `2.5rem 2.25rem 2rem` padding and 2-column bottom delivery ledger, `minmax(0, 1.08fr)` interactive exploded architecture plate).
  - `<=1180px`: Witness rail hides; claim and plate split `1fr / 1fr`.
  - `<=900px`: Collapses to a single stacked column with a `1.5px` horizontal rule dividing claim from `FIG. 01`.
  - `<=820px`: Compact hero padding (`1.1rem 1rem 1rem`), ledger hides so the first viewport stays decisive, and the 4-column numeral tab bar reflows into a `2×2` grid.
- **Projects Plates:** Strictly scoped grids—never relying on unscoped `:nth-child` spanning hacks:
  - Featured plates (`FIG. 02`–`FIG. 05`): 2-column grid (`repeat(2, minmax(0, 1fr))`, `1.75rem` gap), collapsing to 1 column at `<=900px`.
  - Secondary plates (`FIG. 06`–`FIG. 08`): 3-column grid (`repeat(3, minmax(0, 1fr))`, `1.5rem` gap), collapsing to 2 columns at `<=1024px` and 1 column at `<=820px`.
- **Trajectory & Production Dossier:** Asymmetric 2-column split (`minmax(0, 0.92fr) minmax(0, 1.08fr)`, `2rem` gap) pairing the framed `Sistema Apoio` production dossier with the top-and-bottom ruled timeline ledger (`144px` marker column + content column). Stacks at `<=1024px`; timeline marker stacks over content at `<=820px`.
- **Cross-Linked Stack Matrix:** Shared-border `2×2` architectural grid (`border-top` and `border-left` on the container, `border-right` and `border-bottom` on each `stack-cell`, `1.5rem 1.6rem` padding) collapsing to 1 column at `<=900px`.
- **Contact Footer & Colophon:** Split `1fr auto` contact panel (`3rem 2.5rem` padding) above a `1rem 2.5rem` colophon strip; actions left-align at `<=1024px` and stretch to full-width (`100%`) buttons at `<=480px`.

### Named Rules

**The Single Ruled Sheet Rule.** Never break the outer double-ruled folio frame with floating full-bleed dark bands or detached bento islands. All content belongs inside the sheet's continuous grid of structural hairlines.

**The Strict DOM-Order Rule.** Responsive grid reflows must never reorder interactive elements visually relative to DOM order (WCAG 2.4.3). Every interactive target must maintain at least `44×44px` hit dimensions on mobile (`min-height: 44px`), including proof links at `<=480px`.

## Elevation & Depth

This system is **strictly flat—zero `box-shadow`, zero `drop-shadow`, and zero glassmorphic blur** exist anywhere in the interface.

Instead of artificial lift, spatial hierarchy is established through four architectural print mechanisms:

1. **Two-weight ink rules:** Heavy `1.5px solid var(--rule)` borders denote primary structural enclosures (outer folio sheet, cards, buttons, section partitions, matrix cells), while `1px solid var(--rule-fine)` lines denote internal subdivisions (header columns, figure bars, tag outlines, disclosure seams, timeline rows).
2. **Four-step paper layering:** Recessed tags (`--paper-subtle`), witness margins and plate headers (`--paper-margin`), base drafting canvas (`--paper`), and elevated plates/cards (`--paper-raised`) separate regions cleanly without shadows.
3. **Inset double-line framing:** The outer folio uses `outline: 1px solid var(--rule-fine)` at `outline-offset: 4px` (`2px` on mobile), echoed in miniature by the `3px` inset inner hairline on primary and secondary buttons.
4. **45° diagonal section hatching:** Active diagram modules and architectural blocks use an `8×8px` rotated SVG `<pattern>` backed by a `fill="var(--paper-raised)"` `<rect>` beneath the `45°` hatching line (`--hatch-stroke`, `stroke-width: 1.15`) so hatched plates stay opaque over dashed axes and signal solid cross-sections clearly in both themes.

### Named Rules

**The Zero-Shadow Rule.** Never add `box-shadow`, `filter: drop-shadow()`, or blurred glow behind cards, buttons, or headers. If an element needs stronger separation, step its paper token (`--paper` → `--paper-raised`) or upgrade its rule from `1px var(--rule-fine)` to `1.5px var(--rule)`.

**The Structural Hairline Rule.** Every border must justify its weight: `1.5px` (`--rule`) for outer boundaries and interactive controls, `1px` (`--rule-fine`) for internal dividers, and `2px` (`--carmine`) exclusively for active diagram boxes and `:focus-visible` outlines.

## Shapes

Form language follows mechanical drafting instruments: razor-sharp right angles (`0px` border-radius) for all sheets, cards, buttons, tags, disclosures, and icon frames, paired with pure circles (`50%`) reserved solely for technical notation.

- **Rectilinear drafting containers (`0px` radius):** Folio sheet, sticky header, project plate cards, media frames (`16:10` screenshots, `16:9` SVG schematics), buttons, tabs, disclosure drawers, technology tags, and `34×34px` (`28×28px` colophon) monogram/icon boxes.
- **Double-ruled sheet & plate buttons:** Outer sheet combines `1.5px solid var(--rule)` border with `1px solid var(--rule-fine)` outer outline (`4px` offset desktop, `2px` mobile). Action buttons pair an outer `1.5px` border with a `::before` inset `1px` inner hairline (`inset: 3px`, `currentColor` at `0.28` opacity), echoing engraved brass/patent plates.
- **Circular drafting notation (`50%` radius):** Strictly confined to section-header crosshair registration marks (`14×14px` circle with `3px` protruding vertical/horizontal hairlines), the concentric `UTFPR · ADS` witness seal (`r="50"` solid outer, `r="42"` dashed `3 3` inner), numbered SVG callout badges (`r="16"`), and curved leader terminal dots (`r="3.5"`–`4"`).
- **SVG schematic geometry:** All diagrams share a standardized vocabulary: `8×8px` `45°` hatch patterns backed with a `var(--paper-raised)` `<rect>` and applied via inline `style={{ fill: 'url(#hatch-...)' }}` so box classes never override the pattern, dashed vertical/frame axes (`stroke-dasharray: 4 5` or `5 4`), `1.4px` sharp rectangles (`2px` carmine when active), and cubic Bézier curved leaders (`1.25px` `--ink-muted` at rest, `1.9px` `--carmine` when active).

### Named Rules

**The Drafting-Square Rule.** Never apply rounded pill corners (`8px`, `12px`, `9999px`) to buttons, cards, or technology tags. Circular geometry (`50%`) is reserved exclusively for technical drafting marks: crosshairs, witness seals, callout circles, and leader dots.

## Components

Every component feels engraved, tactile, and immediately verifiable—sharp ink boundaries, unambiguous interactive affordances, and restrained micro-transitions (`140ms–280ms`) that collapse cleanly under `prefers-reduced-motion: reduce`.

### Buttons

Engraved double-ruled plates with instant ink inversion and tactile `1px` press feedback.

- **Shape:** Sharp rectangular edges (`0px` radius) with `1.5px` outer border and `1px` inset hairline (`inset: 3px`, `opacity: 0.28`). Minimum touch height `44px`.
- **Primary:** Solid ink background (`--ink`), bond paper text (`--paper`), `0.65rem 1.2rem` padding, `Work Sans` `0.875rem` weight `600`, `0.02em` letter-spacing.
- **Primary Hover:** Shifts cleanly to solid carmine (`--carmine`) with polarity-paired `--on-carmine` ink (`#f5f6f7` light / `#101318` dark, `>=6.28:1` WCAG AA contrast) over `150ms ease`.
- **Secondary:** Raised paper background (`--paper-raised`), ink text (`--ink`), `1.5px solid var(--rule)` border. Hover fills with carmine soft wash (`--carmine-soft`), carmine border, and carmine text.
- **Active & Focus:** `:active` depresses `translateY(1px)`; `:focus-visible` renders a crisp `2px solid var(--carmine)` outline at `outline-offset: 3px`.
- **Utility Toggles:**
  - _Theme Toggle:_ Sharp `44×44px` minimum raised-paper control (`1.5px solid var(--rule)`), `16px` sun/moon SVG icon plus `"Claro"`/`"Escuro"` label (label hides at `<=480px`), carmine wash on hover.
  - _Assembly Toggle (`FIG. 01`):_ Touch-sized `44px` minimum monospace button (`1px solid var(--rule)`, `0.45rem 0.85rem` padding, `0.75rem` `JetBrains Mono`, `white-space: nowrap`) switching `aria-pressed` between `"Vista explodida"` and `"Vista montada"`, holding carmine soft wash when pressed.

### Tags & Status Notices

Crisp monospace spec chips that stay strictly informational and never impersonate interactive buttons.

- **Technology Tag:** Sharp `0px` corners, `--paper-subtle` fill, `1px solid var(--rule-fine)` hairline, `0.28rem 0.6rem` padding, `JetBrains Mono` `0.75rem` weight `500` in `--ink`.
- **Private-Code Status Note:** Borderless inline-flex metadata (`--ink-muted`, `JetBrains Mono` `0.78rem`) paired with a `14px` lock icon (`"Código privado"`). Deliberately lacks button borders or double hairlines so visitors never mistake private-repository honesty for a disabled or clickable button.

### Cards / Containers

Ruled archival plates combining numbered figure headers, authentic media or native vector schematics, expandable specs, and anchored action rows.

- **Corner Style:** Sharp `0px` corners.
- **Background:** Raised paper (`--paper-raised`) with a `--paper-margin` media title bar (`FIG. 02` in carmine on the left, source domain/spec label in `--ink-muted` on the right).
- **Shadow Strategy:** None (`0px` flat; see Elevation & Depth).
- **Border:** `1.5px solid var(--rule)` outer frame with `1px solid var(--rule-fine)` horizontal partitions below the title bar and media frame.
- **Media Frame:** Real shipped screenshots render in a `16:10` container (`object-fit: cover; object-position: top center;`, zero fake browser/macOS dots). Source-only engineering projects (`FIG. 04`, `FIG. 05`, `FIG. 07`) render native light/dark inline SVG schematics inside a `16:9` `--paper` stage (`aspect-ratio: auto` at `<=480px`).
- **Internal Padding & Disclosure:** Body uses `1.35rem 1.45rem 1.45rem` padding (`1.15rem 1rem 1.25rem` at `<=480px`) and `0.85rem` vertical rhythm. Featured plates include a native `<details>` `"Especificação técnica"` drawer (`min-height: 44px` summary, `180ms ease` rotating chevron, technical note + carmine-checked highlights).
- **Related Containers:** _Production Dossier_ (`Sistema Apoio` framed in `1.5px solid var(--rule)`, `1.5rem` padding, ruled header with `"ATIVO"` in carmine, definition-list specs) and _Stack Matrix Cell_ (shared-border `1.5rem 1.6rem` grid cell ending with underlined carmine cross-reference proof links).

### Navigation

Sticky ruled specification bar anchoring sheet orientation without obscuring scroll targets (`scroll-padding-top: 5.5rem`).

- **Structure:** Three hairline-divided cells (`border-bottom: 1.5px solid var(--rule)`): left `[LF]` boxed monogram (`34×34px`, `1.5px solid var(--rule)`) + name/subtitle, center 4-link uppercase nav (`0.88rem` weight `600`, `0.03em` tracking, `min-height: 44px`), right sheet ID (`FOLHA 01 · UTFPR`) + theme toggle.
- **Active / Hover State:** Scroll-spy marks the active section with `aria-current="location"`, shifts text to `--carmine`, and animates a centered `2.5px` carmine bottom bar (`transform: scaleX(0)` → `scaleX(1)`, `180ms cubic-bezier(0.22, 1, 0.36, 1)`).
- **Skip Link & Mobile:** Fixed high-contrast skip link (`Pular para o conteúdo`) slides into view on focus (`top: 16px`, `--ink` fill, `--paper` text, `1.5px solid var(--carmine)` border). Below `820px`, navigation reflows into Row 2 left of the theme toggle with zero horizontal scrolling and strict DOM tab order.

### Interactive Exploded Architecture Plate (`FIG. 01`)

The signature interactive centerpiece linking all four layers of Luiz Felipe Ramos's engineering work in the first viewport.

- **Visual Structure:** Raised-paper panel topped by a `--paper-margin` header (`FIG. 01 · CAMADAS DE ATUAÇÃO` + `44px` exploded/assembled toggle), a `560×384` interactive SVG stage with dashed central axis and four clickable stacked modules (`10` Sistema Apoio, `20` Dice & Dragons, `30` MolTox, `40` Receitas · SGRIF · C), a 4-column `role="tablist"` numeral selector bar (`min-height: 48px` per tab), and an `aria-live="polite"` inspection readout with a `min-height: 44px` anchor link straight to the corresponding figure or trajectory section.
- **State & Motion:** Toggling exploded vs. assembled shifts module vertical positions smoothly (`280ms cubic-bezier(0.22, 1, 0.36, 1)`). Selecting any layer activates its `45°` SVG hatch fill (with `var(--paper-raised)` pattern backing rect), `2px` carmine box outline, curved carmine cubic Bézier leader line, solid carmine `r="16"` callout circle with `--on-carmine` numeral ink, and carmine-tinted tab state.

### Patent SVG Schematics & Crosshair Registration Marks

Consistent technical illustration primitives shared across `FIG. 01`, `FIG. 04` (hybrid Express/PostgreSQL/MongoDB Docker architecture), `FIG. 05` (MVC/DAO/PDO reservation pipeline + ledger), and `FIG. 07` (weighted directed graph with DFS/BFS edges).

- **Conventions:** All strokes, fills, markers, and labels read semantic CSS classes backed by theme tokens (`--paper-raised`, `--ink`, `--ink-secondary`, `--ink-muted`, `--rule-fine`, `--carmine`, `--hatch-stroke`). Every diagram declares `role="img"` and a descriptive Portuguese `aria-label`. Section heads pair a `14×14px` circular CSS crosshair mark with tabular monospace sheet codes.

## Do's and Don'ts

### Do:

- **Do** enclose every screen and section inside the double-ruled patent sheet frame (`1.5px solid var(--rule)` border + `1px solid var(--rule-fine)` outline at `4px` offset on desktop, `2px` on mobile) and divide sections with continuous ink hairlines.
- **Do** bind all HTML elements and inline SVG diagrams strictly to the `:root` / `[data-theme='dark']` CSS custom properties so light (`#f5f6f7` / `#141517` / `#b31a1a`) and dark (`#101318` / `#f0ece2` / `#f26b6b`) modes maintain WCAG AA contrast automatically.
- **Do** pair upright `Cinzel` (`600`) for display/headline/plate titles, `Work Sans` (`400–700`) for prose constrained to `54ch–62ch`, and `JetBrains Mono` (`500–600`, `tabular-nums`) exclusively for figure codes, reference numerals, tags, and technical metadata.
- **Do** keep every interactive control at `>=44×44px` on mobile, preserve identical DOM and visual focus order across breakpoints (WCAG 2.4.3), provide `aria-live="polite"` feedback for dynamic readouts and clipboard copy actions, and honor `prefers-reduced-motion: reduce`.
- **Do** differentiate clickable links (double-ruled `plate-btn` controls) from non-clickable statuses (`Código privado` muted mono note with lock icon), and ground every stack claim with direct anchor proof links.

### Don't:

- **Don't** introduce `box-shadow`, blurred ambient glows, background grid slop, or dark-purple/neon accent palettes—this system communicates depth exclusively through paper tonality, ink rules, and 45° SVG hatching.
- **Don't** round buttons, cards, or technology tags (`border-radius` stays `0px`), and never wrap project screenshots in fake macOS traffic-light window bars.
- **Don't** place eyebrow labels above section `h2` headings, italicize `Cinzel`, or use `JetBrains Mono` for multi-sentence body copy.
- **Don't** hard-code light-only or dark-only hex colors inside SVG schematics or bypass the shared `svg-*` token classes.
- **Don't** fabricate downloadable CV buttons, skill percentage bars, synthetic metrics, or fake public repository links for private projects.
