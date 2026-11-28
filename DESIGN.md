---
name: 'Luiz Felipe Ramos — Modern Matte Human Showcase'
description: 'A calm, dark-default developer portfolio design system pairing matte charcoal surfaces, warm chalk ink, and burnt terracotta accents with warm-stone light parity, Bricolage Grotesque display headings, Work Sans body copy, and JetBrains Mono metadata.'
colors:
  terracotta: '#e07543'
  terracotta-hover: '#ea8859'
  on-terracotta: '#121316'
  terracotta-soft: 'rgba(224, 117, 67, 0.13)'
  terracotta-border: 'rgba(224, 117, 67, 0.42)'
  selection-dark: 'rgba(224, 117, 67, 0.28)'
  matte-charcoal: '#121316'
  hero-graphite: '#1a1c21'
  tinted-slate: '#16181c'
  card-charcoal: '#181a1f'
  surface-hover: '#1e2128'
  surface-subtle: '#22252d'
  warm-chalk: '#eceae4'
  chalk-secondary: '#c0bdb5'
  chalk-muted: '#9b9992'
  hairline-dark: 'rgba(236, 234, 228, 0.1)'
  hairline-strong-dark: 'rgba(236, 234, 228, 0.22)'
  header-dark: 'rgba(18, 19, 22, 0.86)'
  light-terracotta: '#a63d12'
  light-terracotta-hover: '#8b310d'
  light-on-terracotta: '#ffffff'
  light-terracotta-soft: 'rgba(166, 61, 18, 0.08)'
  light-terracotta-border: 'rgba(166, 61, 18, 0.36)'
  selection-light: 'rgba(166, 61, 18, 0.18)'
  light-canvas: '#faf8f5'
  light-hero-band: '#ede8df'
  light-tinted: '#f3efe8'
  light-surface: '#ffffff'
  light-surface-hover: '#faf7f2'
  light-surface-subtle: '#ede8df'
  light-ink: '#18181a'
  light-ink-secondary: '#43413d'
  light-ink-muted: '#5c5851'
  hairline-light: 'rgba(24, 24, 26, 0.11)'
  hairline-strong-light: 'rgba(24, 24, 26, 0.25)'
  header-light: 'rgba(250, 248, 245, 0.88)'
typography:
  display:
    fontFamily: "'Bricolage Grotesque', system-ui, -apple-system, sans-serif"
    fontSize: 'clamp(2.45rem, 4.6vw, 3.75rem)'
    fontWeight: 700
    lineHeight: 1.04
    letterSpacing: '-0.03em'
  headline:
    fontFamily: "'Bricolage Grotesque', system-ui, -apple-system, sans-serif"
    fontSize: 'clamp(1.85rem, 3vw, 2.45rem)'
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: '-0.025em'
  title:
    fontFamily: "'Bricolage Grotesque', system-ui, -apple-system, sans-serif"
    fontSize: '1.42rem'
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: '-0.02em'
  body:
    fontFamily: "'Work Sans', system-ui, -apple-system, sans-serif"
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.62
    letterSpacing: '0em'
  label:
    fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace"
    fontSize: '0.78rem'
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: '0em'
rounded:
  chip: '7px'
  mark: '9px'
  sm: '10px'
  control: '11px'
  card: '16px'
  portrait: '24px'
  portrait-backdrop: '26px'
  full: '999px'
spacing:
  xs: '8px'
  sm: '12px'
  md: '16px'
  lg: '24px'
  xl: '36px'
  2xl: '56px'
components:
  button-primary:
    backgroundColor: '{colors.terracotta}'
    textColor: '{colors.on-terracotta}'
    typography: '{typography.body}'
    rounded: '{rounded.control}'
    padding: '0.65rem 1.25rem'
    height: '44px'
  button-primary-hover:
    backgroundColor: '{colors.terracotta-hover}'
    textColor: '{colors.on-terracotta}'
  button-ghost:
    backgroundColor: '{colors.card-charcoal}'
    textColor: '{colors.warm-chalk}'
    typography: '{typography.body}'
    rounded: '{rounded.control}'
    padding: '0.65rem 1.25rem'
    height: '44px'
  button-ghost-hover:
    backgroundColor: '{colors.surface-hover}'
    textColor: '{colors.warm-chalk}'
  icon-pill:
    backgroundColor: 'transparent'
    textColor: '{colors.chalk-secondary}'
    typography: '{typography.body}'
    rounded: '{rounded.control}'
    padding: '0 0.9rem'
    height: '44px'
  icon-pill-hover:
    backgroundColor: '{colors.card-charcoal}'
    textColor: '{colors.warm-chalk}'
  theme-toggle:
    backgroundColor: '{colors.card-charcoal}'
    textColor: '{colors.chalk-secondary}'
    typography: '{typography.body}'
    rounded: '{rounded.sm}'
    padding: '0 0.9rem'
    height: '44px'
  nav-link:
    backgroundColor: 'transparent'
    textColor: '{colors.chalk-secondary}'
    typography: '{typography.body}'
    rounded: '{rounded.sm}'
    padding: '0 0.85rem'
    height: '44px'
  nav-link-active:
    backgroundColor: '{colors.terracotta-soft}'
    textColor: '{colors.terracotta}'
  tag-tech:
    backgroundColor: '{colors.surface-subtle}'
    textColor: '{colors.chalk-secondary}'
    typography: '{typography.label}'
    rounded: '{rounded.chip}'
    padding: '0.25rem 0.6rem'
  project-card:
    backgroundColor: '{colors.card-charcoal}'
    textColor: '{colors.warm-chalk}'
    rounded: '{rounded.card}'
    padding: '1.45rem 1.5rem 1.5rem'
  archive-list:
    backgroundColor: '{colors.card-charcoal}'
    textColor: '{colors.warm-chalk}'
    rounded: '{rounded.card}'
    padding: '1.25rem 1.4rem'
---

# Design System: Luiz Felipe Ramos — Modern Matte Human Showcase

## Overview

**Creative North Star: "Modern Matte Human Showcase"**

This design system frames Luiz Felipe Ramos's engineering portfolio as a calm, human-first studio showcase rather than a loud developer template or a rigid technical specification sheet. It opens with a real GitHub portrait (`public/avatar.jpg`) resting on an elevated matte charcoal hero band paired with warm chalk typography and a single burnt terracotta accent, immediately introducing the person behind the production software at UTFPR (`Sistema Apoio`, DIPROSI/COGETI) and independently shipped web apps.

The visual posture is restrained, modern, and honestly proportioned to the work on hand: four featured project cards in a balanced `2×2` grid followed by a compact 3-row archive container for secondary experiments—preventing bloated filler cards while keeping real screenshots, clean `520×325` vector architecture diagrams, and direct links front and center. The system defaults to matte dark mode (`data-theme="dark"`) and ships a full warm-stone light alternate (`data-theme="light"`), initialized before first paint via an inline anti-FOUC script and persisted in `localStorage` (`portfolio-theme`).

The system explicitly rejects neon or dark-purple developer portfolio clichés, glowing gradient backdrops, heavy drop shadows, stiff outer document borders, fake macOS window chrome, stacked eyebrow labels above headings, skill percentage bars, and fabricated metrics or CV downloads.

**Key Characteristics:**

- **Human-first dark-default hero:** Real square portrait (`260×260px` desktop, `144×144px` mobile) framed over an offset terracotta tint plane inside a subtly lifted matte hero band.
- **Quiet matte tonal layering:** Hierarchy emerges from measured neutral steps (`#121316` → `#16181c` → `#181a1f` → `#1a1c21` → `#1e2128` → `#22252d` in dark; `#faf8f5` → `#f3efe8` → `#ede8df` → `#ffffff` in warm-stone light) and `1px` translucent hairlines, with zero drop shadows.
- **Single terracotta chromatic voice:** Warm terracotta (`#e07543` dark / `#a63d12` light) harmonizes with the portrait and signals primary CTAs, active navigation, role subtitle, inline statuses, proof links, and focus outlines without ever overwhelming content.
- **Honest two-tier showcase sizing:** Four full-detail featured cards (`2×2`) paired with one divided 3-row archive container so secondary projects stay compact and scannable.
- **Warm modernist typography:** Tight-tracked `Bricolage Grotesque` display headings paired with readable `Work Sans` Portuguese prose and restrained `JetBrains Mono` strictly for inline statuses, metadata, and technical chips.

## Colors

A calm, matte neutral palette—deep charcoal surfaces with warm chalk ink by default, switching to warm stone paper and crisp white cards in light mode—accented exclusively by burnt terracotta.

### Primary

- **Burnt Terracotta** (`--accent`, dark: `#e07543` / light: `#a63d12`): The system's sole chromatic accent. Used for primary CTA buttons, the hero role line, active navigation text, inline project and production statuses, inline timeline periods, stack icon glyphs, cross-reference proof links, back-to-top anchor, diagram highlight strokes, and `:focus-visible` outlines.
- **Terracotta Hover** (`--accent-hover`, dark: `#ea8859` / light: `#8b310d`): Brightened in dark mode and deepened in light mode to confirm pointer hover on primary solid buttons.
- **On-Terracotta Ink** (`--on-terracotta` / `--on-accent`, dark: `#121316` / light: `#ffffff`): High-contrast foreground paired with solid `--accent` fills on primary buttons and the focused skip link, guaranteeing WCAG AA contrast in both themes.
- **Terracotta Soft Tint** (`--accent-soft`, dark: `rgba(224, 117, 67, 0.13)` / light: `rgba(166, 61, 18, 0.08)`): Low-opacity warm wash for active navigation pills, the Hero portrait's offset backdrop plane, stack category icon badges, and highlighted SVG diagram nodes.
- **Terracotta Border** (`--accent-border`, dark: `rgba(224, 117, 67, 0.42)` / light: `rgba(166, 61, 18, 0.36)`): Semi-transparent terracotta stroke defining the Hero portrait's offset backdrop edge.
- **Selection Tint** (`--selection-bg`, dark: `rgba(224, 117, 67, 0.28)` / light: `rgba(166, 61, 18, 0.18)`): Text-selection background paired with `--ink`.

### Neutral

- **Matte Charcoal / Warm Stone Canvas** (`--bg`, dark: `#121316` / light: `#faf8f5`): Primary page background, scrollbar track, and `<meta name="theme-color">` value.
- **Hero Graphite / Warm Stone Hero Band** (`--bg-hero`, dark: `#1a1c21` / light: `#ede8df`): Gently elevated matte band framing the Hero portrait and introduction beneath the sticky header.
- **Tinted Slate / Warm Sand Band** (`--bg-tinted`, dark: `#16181c` / light: `#f3efe8`): Alternating section canvas for the Trajectory/Production band, the Contact Footer, and inline SVG diagram stages.
- **Card Charcoal / Pure White Surface** (`--surface`, dark: `#181a1f` / light: `#ffffff`): Primary container fill for featured project cards, the compact archive container, the `Sistema Apoio` production card, stack cards, ghost buttons, timeline icon wells, and theme toggle.
- **Surface Hover** (`--surface-hover`, dark: `#1e2128` / light: `#faf7f2`): Restrained hover elevation for ghost buttons, theme toggle, and archive rows.
- **Surface Subtle** (`--surface-subtle`, dark: `#22252d` / light: `#ede8df`): Soft recessed surface for technology tag chips, the `LF` brand monogram badge, hovered nav items, and media loading backdrops.
- **Warm Chalk / Deep Obsidian Ink** (`--ink`, dark: `#eceae4` / light: `#18181a`): Primary high-contrast foreground for display headings, titles, emphasis, disclosure triggers, and primary SVG labels.
- **Secondary Ink** (`--ink-secondary`, dark: `#c0bdb5` / light: `#43413d`): Long-form prose, hero bio, project descriptions, timeline notes, inactive nav links, and technology tag labels.
- **Muted Ink** (`--ink-muted`, dark: `#9b9992` / light: `#5c5851`): Context metadata, hero summary strip, private-code notices, definition-list keys, footer metadata, and secondary SVG annotations—calibrated for WCAG AA contrast (`>=4.5:1`) across both themes.
- **Quiet Hairline & Strong Hairline** (`--border`, dark: `rgba(236, 234, 228, 0.1)` / light: `rgba(24, 24, 26, 0.11)`; `--border-strong`, dark: `rgba(236, 234, 228, 0.22)` / light: `rgba(24, 24, 26, 0.25)`): Translucent `1px` borders separating sections, cards, and interactive controls without visual stiffness.
- **Header Frosted Backdrop** (`--header-bg`, dark: `rgba(18, 19, 22, 0.86)` / light: `rgba(250, 248, 245, 0.88)`): Translucent header fill paired with `backdrop-filter: blur(12px)`.

### Named Rules

**The Single Terracotta Accent Rule.** Burnt terracotta (`--accent`) is the only chromatic color in the interface. Keep it focused on primary actions, active navigation, role/status indicators, proof links, and focus outlines—never flood whole sections or secondary buttons with accent fills.

**The Dark-Default Parity Rule.** Dark mode (`:root, [data-theme='dark']`) is the canonical default, and every HTML surface, translucent hairline, and inline SVG diagram class (`.diag-*`) must bind exclusively to theme custom properties so warm-stone light mode (`[data-theme='light']`) preserves identical hierarchy and WCAG AA contrast (`>=4.5:1` text, `>=3:1` UI).

## Typography

**Display Font:** `Bricolage Grotesque` (with `system-ui, -apple-system, sans-serif` fallback; self-hosted variable WOFF2 weights `500–700`, `latin` and `latin-ext`, declared in `src/styles/fonts.css`)
**Body Font:** `Work Sans` (with `system-ui, -apple-system, sans-serif` fallback; self-hosted variable WOFF2 weights `400–700`, `latin` and `latin-ext`)
**Label/Mono Font:** `JetBrains Mono` (with `ui-monospace, SFMono-Regular, monospace` fallback; self-hosted variable WOFF2 weights `400–600`, `latin` and `latin-ext`)

**Character:** Expressive yet unpretentious `Bricolage Grotesque` headings bring modern studio warmth with tight negative tracking, balanced by clean humanist `Work Sans` for effortless Brazilian Portuguese reading and crisp `JetBrains Mono` for compact technical metadata.

### Hierarchy

- **Display** (`Bricolage Grotesque`, weight `700`, `clamp(2.45rem, 4.6vw, 3.75rem)`, line-height `1.04`, letter-spacing `-0.03em`, `text-wrap: balance`): Hero name heading (`h1`). Paired directly below with the terracotta hero role line (`Bricolage Grotesque`, weight `500`, `clamp(1.18rem, 2vw, 1.45rem)`, line-height `1.3`).
- **Headline** (`Bricolage Grotesque`, weight `700`, `clamp(1.85rem, 3vw, 2.45rem)`, line-height `1.12`, letter-spacing `-0.025em`, `text-wrap: balance`): Primary section headings (`h2`) and the footer contact headline (`clamp(2rem, 3.5vw, 2.75rem)`, line-height `1.08`).
- **Title** (`Bricolage Grotesque`, weight `700`, `1.15rem–1.45rem`, line-height `1.2–1.28`, letter-spacing `-0.015em` to `-0.02em`): Featured project titles (`1.42rem`), archive subsection heading and `Sistema Apoio` production card heading (`1.45rem`), stack card headings (`1.24rem`), timeline role headings (`1.18rem`), archive row headings (`1.15rem`), and header brand wordmark (`1rem`, weight `600`).
- **Body** (`Work Sans`, weight `400`, `1rem` base / `1.04rem` hero bio / `0.92rem–0.95rem` cards and archive rows, line-height `1.55–1.66`, `text-wrap: pretty`): Explanatory prose capped at `52ch–60ch` max-width for comfortable scanning.
- **Label / Technical Mono** (`JetBrains Mono`, weight `500–600`, `0.76rem–0.86rem`, line-height `1.4`): Reserved for the `LF` brand mark (`0.78rem`), hero location/context line (`0.8125rem`), inline project and production status labels (`0.78rem`), technology tags (`0.76rem`), production spec keys (`0.76rem`, uppercase, `0.04em` tracking), inline timeline period labels (`0.78rem`), stack proof label (`0.76rem`), direct email callout (`0.86rem`), footer build metadata (`0.8rem`), and SVG diagram annotations (`15px` mono paired with `18px` display titles and `16px` body labels).

### Named Rules

**The Tight-Display & Zero-Eyebrow Rule.** Set `Bricolage Grotesque` headings in sentence case with negative tracking (`-0.015em` to `-0.03em`) and `text-wrap: balance`; never stack eyebrow or kicker labels above `h2` or `h3` headings—place status and period metadata inline on the same baseline as `h3` (as in project cards, the `Sistema Apoio` card, and timeline entries).

**The Metadata-Only Mono Rule.** Restrict `JetBrains Mono` strictly to compact technical labels, technology chips, inline status/period markers, email addresses, and diagram annotations—never set multi-sentence prose or primary button labels in monospace.

## Layout

Content lives inside a centered `1120px` max-width container (`width: min(1120px, calc(100% - 3rem))` on desktop, tightening to `calc(100% - 2rem)` at `<=768px`) spanning full-bleed matte bands that alternate cleanly between `--bg`, `--bg-hero`, and `--bg-tinted`. Standard sections use `clamp(3.75rem, 7vw, 5.5rem)` vertical padding with `2.25rem` (`36px`) below each section header.

### Spatial Grids & Responsive Behavior

- **Sticky Header (`min-height: 68px`):** Three-column grid (`auto 1fr auto`: brand mark + name, centered 4-link scroll-spy navigation, theme toggle). At `<=768px`, it reflows into a 2-row grid (`1fr auto`, brand spanning full top row, nav on bottom-left, theme toggle on bottom-right) preserving strict DOM-to-visual tab order (WCAG 2.4.3). At `<=560px`, the theme toggle label hides so the control remains a clean `44×44px` icon button.
- **Hero Band:** Full-bleed `--bg-hero` band (`padding: clamp(3.25rem, 7vw, 5.25rem) 0 clamp(3rem, 6vw, 4.75rem)`, tightening to `2rem 0 2.5rem` at `<=768px`) with an asymmetric 2-column grid (`272px minmax(0, 1fr)`, `clamp(2rem, 5vw, 4rem)` gap) pairing the `260×260px` portrait on the left with display copy, actions, and meta strip on the right. Collapses to a single column at `<=768px` with a `144×144px` portrait.
- **Featured Projects Grid (`2×2`):** Two equal columns (`repeat(2, minmax(0, 1fr))`, `1.75rem` gap) holding the four featured cards (`Dice & Dragons`, `MolTox`, `Portfólio de Receitas`, `SGRIF`), collapsing to `1fr` at `<=960px`.
- **Compact Archive List:** Placed `3.5rem` below the featured grid inside one rounded `16px` surface. Each of the 3 rows uses a 3-column grid (`128px minmax(0, 1fr) auto`, `1.35rem` gap, `1.25rem 1.4rem` padding) pairing a `128×80px` preview thumbnail (or `C · Grafos` icon box) with summary copy and right-aligned compact actions. At `<=960px`, actions wrap full-width below the `112px` thumbnail and text; at `<=560px`, rows stack to `1fr` with a full-width `164px`-tall preview banner.
- **Experience & Formation Band (`section-block--tinted`):** Asymmetric 2-column split (`minmax(0, 0.92fr) minmax(0, 1.08fr)`, `2.25rem` gap) pairing the `Sistema Apoio` production card (with inline `<h3>` + `"Em produção"` header row) with a 3-item icon-led timeline (`40px minmax(0, 1fr)` per item, each with an inline `<h3>` + period header row). Collapses to `1fr` at `<=960px`.
- **Stack Proof Grid (`2×2`):** Two equal columns (`repeat(2, minmax(0, 1fr))`, `1.4rem` gap) of rounded `16px` cards linking every technology group back to real project or trajectory anchors; collapses to `1fr` at `<=960px`.
- **Contact Footer (`--bg-tinted`):** Two-column split (`minmax(0, 1fr) auto`, `2rem` gap, `max-width: 440px` right-aligned action cluster) above a flexible bottom bar (`brand`, build metadata, `Voltar ao topo`). Actions left-align at `<=960px` and expand to `100%` width at `<=560px`.

### Named Rules

**The Honest-Sizing Rule.** Never inflate secondary experiments into oversized cards to pad page height. Primary shipped systems earn `2×2` featured cards; secondary algorithms and academic prototypes stay inside the compact divided archive list.

**The Strict DOM-Order & Touch-Target Rule.** Responsive reflows must keep DOM order identical to visual focus order (WCAG 2.4.3). Every interactive link, button, toggle, and `<summary>` trigger maintains at least `44px` touch height (`44×44px` minimum on mobile, including stack proof links at `<=560px`).

## Elevation & Depth

This system uses **zero `box-shadow` and zero `drop-shadow` anywhere in the interface**. Depth is conveyed strictly through calm matte surface stepping, quiet translucent hairlines, and two restrained plane cues:

1. **Matte tonal surface layering:** Alternating section canvases (`--bg`, `--bg-hero`, `--bg-tinted`) lift cards (`--surface`), interactive hover fills (`--surface-hover`), and recessed metadata chips (`--surface-subtle`) cleanly without synthetic shadows.
2. **Quiet `1px` translucent hairlines:** Borders use low-opacity foreground tints (`--border` at `10%–11%` opacity at rest, stepping to `--border-strong` at `22%–25%` opacity on hover or structural emphasis) so containers feel crisp yet weightless.
3. **Frosted sticky header:** The sticky navigation bar uses semi-opaque `--header-bg` (`86%–88%` opacity) with `backdrop-filter: blur(12px)` and a single `1px solid var(--border)` bottom seam so scrolling content glides softly underneath.
4. **Flat offset portrait backdrop:** Behind the Hero portrait sits a single flat plane offset by `(11px, 11px)` desktop / `(8px, 8px)` mobile, filled with `--accent-soft` and bordered by `1px solid var(--accent-border)`—creating subtle geometric depth without blur or shadow.

### Named Rules

**The Flat-Matte Depth Rule.** Never add `box-shadow`, glowing halos, or heavy drop shadows to cards, portraits, or buttons. Separate layers by stepping matte surface tokens (`--bg` → `--bg-tinted` → `--surface` → `--surface-hover`) and shifting `1px` translucent hairlines (`--border` → `--border-strong`).

## Shapes

Form language favors calm, softly rounded rectangles tuned proportionally to each element's scale—never razor-sharp `0px` corners and never inflated full-pill capsules on cards or buttons:

- **Portrait & offset plane (`24px` / `26px` desktop; `18px` / `20px` mobile):** Generous rounded-square silhouette for the owner's `460×460` GitHub portrait and its slightly larger nested terracotta backdrop plane.
- **Cards & containers (`16px` radius):** Shared uniformly across featured project cards, the compact archive container, the `Sistema Apoio` production card, and stack cards.
- **Interactive controls & icon wells (`10px`–`11px` radius):** Buttons, hero icon pills, and timeline icon wells use `11px` radius; navigation links, theme toggle, skip link, archive thumbnails, and stack icon badges use `10px`; the `32×32px` `LF` monogram badge uses `9px`.
- **Technology chips (`7px` radius):** Compact, unbordered `--surface-subtle` tags (`0.25rem 0.6rem` padding) that visually stay quieter than interactive `11px` buttons.
- **Circular status & diagram dots (`50%` / `999px`):** Reserved strictly for the `8×8px` live terracotta indicator dot inside the `Sistema Apoio` production card, SVG connector terminal dots (`r="3.5"`–`4"`), and the rounded scrollbar thumb (`999px`).
- **Inline SVG architecture diagrams (`520×325` `16:10` stage):** Native vector schematics for source-only backend projects (`Portfólio de Receitas` and `SGRIF`) use rounded rectangles (`rx="11"`–`14"`), dashed container frames (`stroke-dasharray: 5 5`), high-legibility `18px`/`16px`/`15px` labels, and smooth cubic Bézier or orthogonal connectors driven entirely by `.diag-*` CSS token classes.

### Named Rules

**The Proportional Radius Rule.** Scale border radius consistently by container size: `7px` for non-interactive chips, `9px–11px` for controls and icon badges, `16px` for cards and archive containers, and `24px` (`18px` mobile) exclusively for the Hero portrait frame.

## Components

Every component feels calm, tactile, and straightforward—quiet `1px` hairlines at rest, `150ms–180ms ease` state responses, clear separation between interactive controls and static metadata, and full motion collapse (`0.01ms`) under `prefers-reduced-motion: reduce`.

### Buttons

Softly rounded (`11px` radius) controls with `44px` minimum height, `150ms ease` color/border transitions, and a subtle `translateY(1px)` press response.

- **Primary (`.btn--primary`):** Solid burnt terracotta fill (`--accent`), polarity-paired ink (`--on-accent`: `#121316` dark / `#ffffff` light), `0.65rem 1.25rem` padding (`0.55rem 1rem` for `.btn--sm`), `Work Sans` `0.92rem` weight `600` (`0.875rem` small). Hover transitions to `--accent-hover`.
- **Ghost (`.btn--ghost`):** Matte surface fill (`--surface`), primary ink (`--ink`), `1px solid var(--border)`. Hover shifts to `--surface-hover` with `--border-strong`.
- **Direct Channel Icon Pill (`.icon-pill`):** Transparent resting state, `1px solid var(--border)`, `--ink-secondary` text, `0 0.9rem` padding, `11px` radius, `min-height: 44px`. Hover fills with `--surface`, `--ink`, and `--border-strong`.
- **Theme Toggle (`.theme-toggle`):** `44×44px` minimum button (`10px` radius, `0 0.9rem` padding, `--surface` fill, `1px solid var(--border)`, `16px` sun/moon icon + `"Claro"`/`"Escuro"` label hiding at `<=560px`). Hover shifts to `--surface-hover`, `--border-strong`, and `--ink`.
- **Focus:** Universal `2px solid var(--accent)` focus-visible outline at `outline-offset: 3px`.

### Tags & Status Notices

Informational metadata that never masquerades as clickable buttons.

- **Technology Tag (`.tag-list li`):** Borderless `--surface-subtle` fill, `7px` radius, `0.25rem 0.6rem` padding, `JetBrains Mono` `0.76rem` weight `500` in `--ink-secondary`.
- **Inline Status & Period Labels (`.status-label`, `.production-card__status`, `.timeline-item__period`):** Unboxed `JetBrains Mono` `0.78rem` in `--accent`, placed inline on the same baseline as `<h3>` titles (`App publicado`, `Demo publicada`, `Docker pronto`, `Código público`, `Em produção`, `Atual`, `Em andamento`, `Concluído`)—never stacked above headings as eyebrows.
- **Private-Code Note (`.private-note`):** Borderless inline-flex metadata (`--ink-muted`, `0.82rem` `Work Sans`) paired with a `14px` lock icon (`"Código privado"`), cleanly distinguishing private repositories from clickable GitHub buttons.

### Cards / Containers

Clean `16px`-rounded matte surfaces resting on `1px solid var(--border)` hairlines with zero drop shadows.

- **Featured Project Card (`.project-card`):** Vertical flex card (`--surface`, hover border shifts to `--border-strong` over `180ms ease`). Top media band uses `16:10` aspect ratio with a `1px solid var(--border)` bottom seam—rendering real full-bleed screenshots (`object-fit: cover; object-position: top center;`, zero fake browser chrome) or native `--bg-tinted` `520×325` inline SVG architecture diagrams (`18px`/`16px`/`15px` labels). Card body (`1.45rem 1.5rem 1.5rem` padding, `0.85rem` vertical gap) contains title + inline status, category/context meta, description, an expandable native `<details class="tech-details">` `"Detalhes técnicos"` disclosure (`min-height: 44px` summary, `180ms ease` rotating chevron, technical note + terracotta-checked highlights), technology tags, and bottom-anchored `.btn--sm` actions.
- **Compact Archive Container (`.archive-list` / `.archive-row`):** Single `16px`-rounded `--surface` list housing 3 `1px`-divided rows (`Fibonacci Interativo`, `GrafoSUS`, `Games2U`), each with a `128×80px` (`10px` radius) screenshot or `C · Grafos` terminal icon box, title + context + concise description + tags, and compact `.btn--ghost.btn--sm` actions or private-code note. Row background gently highlights to `--surface-hover` on hover (`150ms ease`).
- **Production & Stack Cards (`.production-card`, `.stack-card`):** `16px`-rounded `--surface` containers (`1.65rem` and `1.5rem` padding). The `Sistema Apoio` card pairs `<h3>` inline with an `8px` terracotta dot + `"Em produção"` status above its description and hairline-separated `<dl>` spec list; stack cards pair a `36×36px` (`10px` radius) `--accent-soft` icon badge with prose, tags, and underlined terracotta `"Onde uso:"` proof anchor links.

### Navigation

Weightless frosted sticky bar (`min-height: 68px`, `scroll-padding-top: 5.5rem`) uniting brand identity, scroll-spy orientation, and theme switching.

- **Brand Link (`.brand-link`):** `32×32px` (`9px` radius) `--surface-subtle` monogram square (`1px solid var(--border-strong)`, `JetBrains Mono` `0.78rem` weight `600` `"LF"`) next to `Bricolage Grotesque` `1rem` weight `600` `"Luiz Felipe Ramos"`.
- **Scroll-Spy Links (`.site-nav a`):** Four sentence-case links (`Projetos`, `Trajetória`, `Stack`, `Contato`, `0.92rem` weight `500`, `min-height: 44px`, `10px` radius, `0 0.85rem` padding). Hover fills with `--surface-subtle` and `--ink`; active section (`aria-current="location"`) highlights with `--accent-soft` background and `--accent` text.
- **Skip Link (`.skip-link`):** Fixed top-left accessibility link (`10px` radius, `--accent` fill, `--on-accent` text, weight `600`) that reveals cleanly at `top: 16px` on keyboard focus.

### Hero Portrait Frame

The signature human anchor in the first viewport.

- **Composition:** A `260×260px` (`144×144px` at `<=768px`) wrapper holding a flat offset backdrop (`translate(11px, 11px)` desktop / `translate(8px, 8px)` mobile, `26px` / `20px` radius, `--accent-soft` fill, `1px solid var(--accent-border)`) behind the owner's square GitHub portrait (`public/avatar.jpg`, `24px` / `18px` radius, `object-fit: cover`, `1px solid var(--border-strong)`).

## Do's and Don'ts

### Do:

- **Do** default to matte dark mode (`#121316` canvas, `#1a1c21` hero band, `#181a1f` cards, `#e07543` terracotta) while maintaining full CSS-token parity with the warm-stone light alternate (`#faf8f5` canvas, `#ede8df` hero/subtle surfaces, `#f3efe8` tinted band, `#ffffff` cards, `#18181a` ink, `#a63d12` terracotta) across all HTML and `.diag-*` SVG elements.
- **Do** lead the first viewport with Luiz Felipe Ramos's real GitHub portrait (`public/avatar.jpg`) in its flat offset terracotta frame beside `Bricolage Grotesque` display typography and direct action links.
- **Do** size project presentation honestly: four `2×2` featured cards with expandable `"Detalhes técnicos"` disclosures and `520×325` (`18px`/`16px`/`15px`) native vector diagrams plus one compact divided archive container for secondary experiments.
- **Do** pair sentence-case `Bricolage Grotesque` (`700`, tight negative tracking) for headings—with inline status/period metadata on `<h3>` rows and zero eyebrows above headings—with `Work Sans` (`400–600`, `52ch–60ch` max-width) for prose and `JetBrains Mono` (`500–600`) strictly for compact metadata, statuses, and tech tags.
- **Do** enforce `>=44×44px` interactive touch targets on mobile, strict DOM-to-visual focus order across breakpoints (WCAG 2.4.3), `aria-live="polite"` feedback on clipboard copy, and `0.01ms` transition collapse under `prefers-reduced-motion: reduce`.

### Don't:

- **Don't** add `box-shadow`, neon glows, purple gradients, or ambient grid backgrounds—depth belongs strictly to matte surface stepping, `1px` translucent hairlines, and the frosted sticky header.
- **Don't** reintroduce rigid archival-blueprint framing, `0px` square borders, ornamental serif display type, eyebrow kicker labels above `h2` or `h3` headings, or fake macOS window dots around screenshots.
- **Don't** disguise non-clickable `"Código privado"` statuses as buttons or fabricate public repository links, downloadable CV buttons, skill bars, or unverified metrics.
- **Don't** hard-code light-only or dark-only hex colors inside inline SVG diagrams; always use the `.diag-*` classes wired to theme tokens.
