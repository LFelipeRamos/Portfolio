# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Technical recruiters & HR (20-second scan):** Reviewing Luiz Felipe Ramos's suitability for software engineering internships, junior full-stack/backend/frontend roles, or freelance work; need immediate clarity on who he is, what he builds today in production, and direct contact links (email, LinkedIn, GitHub).
- **Engineering managers & senior developers:** Evaluating real engineering rigor beyond resume buzzwords — inspecting live demos, public repositories, architectural tradeoffs, data modeling, and production maintenance experience.
- **Peers & collaborators:** Exploring shipped web apps, interactive algorithm visualizations, and university projects.

## Product Purpose

A personal general-showcase developer portfolio (`https://lframosportifolio.pages.dev`) presenting Luiz Felipe Ramos's engineering work — bridging real institutional production systems at UTFPR with independent shipped web applications, backend services, and computer science fundamentals — so visitors can verify his work firsthand and reach out directly.

## Positioning

Unlike student portfolios filled only with tutorial clones or unverified claims, Luiz Felipe Ramos bridges active production software maintenance in a university IT division (**Sistema Apoio** at UTFPR DIPROSI/COGETI — PHP, PostgreSQL, Docker, multi-department business rules) with polished, independently shipped software (**Dice & Dragons** offline-first React 19 + IndexedDB PWA with Vitest/Playwright tests, **MolTox** serverless API proxy, **Fibonacci Interativo**, **Portfólio de Receitas**, **SGRIF**, and **GrafoSUS**).

## Operating Context

- Deployed as a static Vite + React 19 + TypeScript build on Cloudflare Pages (`https://lframosportifolio.pages.dev`), backed by the public repository `LFelipeRamos/Portfolio`.
- Viewed on desktop browsers (office daytime light and developer dark environments) and mobile phones (`390×844` one-handed browsing from LinkedIn/WhatsApp links).
- Written in Brazilian Portuguese (`pt-BR`), preserving authentic technical terminology.

## Capabilities and Constraints

- Static single-page web showcase with zero backend runtime dependencies and zero external analytics/trackers.
- Supports both dark and light themes with anti-FOUC initialization and persistent `localStorage` preference (`portfolio-theme`).
- Must preserve all factual project metadata, honest privacy status (private repositories like `Dice & Dragons` and `Fibonacci Interativo` must never pretend to have public source links), and honest scope attribution (e.g., `Games2U` is a 4-person academic prototype with simulated checkout).
- Timeline labels intentionally remain `Atual`, `Em andamento`, and `Concluído` (no invented start/end years).
- Must expand internal institutional acronyms cleanly on first mention: DIPROSI (Divisão de Projetos e Sistemas) / COGETI (Coordenadoria de Gestão de Tecnologia da Informação) at UTFPR Campus Cornélio Procópio.
- Undecided / absent asset: no downloadable PDF CV exists yet — must not fabricate a CV link or placeholder download.

## Brand Commitments

- **Owner:** Luiz Felipe Fernandes Ramos (`LFelipeRamos`) — Graduando em Análise e Desenvolvimento de Sistemas (UTFPR — Campus Cornélio Procópio), Estagiário em Desenvolvimento de Sistemas (DIPROSI/COGETI — UTFPR), Técnico em Informática (IFPR — Campus Jacarezinho).
- **Voice:** Direct, honest, grounded in concrete engineering tradeoffs and real deliverables; zero hype or inflated marketing claims.
- **Confirmed aesthetic direction constraint (user-selected):** Modern, calm, unexaggerated developer portfolio inspired by the human presence of `una.im` and the restrained craft of `rauno.me` — featuring the owner's GitHub portrait (`public/avatar.jpg`) in the Hero, defaulting to matte dark mode with a light-mode toggle, sized honestly for the current set of projects without padded cards or stiff technical-document borders.

## Evidence on Hand

- **Live published apps & demos:**
  - `Dice & Dragons`: `https://dice-dragons.vercel.app` (private repo; preview `public/previews/dices-dragons.jpg`)
  - `MolTox`: `https://mol-tox.vercel.app` (`https://github.com/LFelipeRamos/MolTox`; preview `public/previews/moltox.jpg` — needs recapture with real loaded results)
  - `Fibonacci Interativo`: `https://fibonacci-interativo.pages.dev/` (private repo; preview `public/previews/fibonacci.jpg`)
  - `Games2U`: `https://games2you.vercel.app` (`https://github.com/LFelipeRamos/Games2U`; preview `public/previews/games2u.jpg`)
- **Public source-only engineering repositories:**
  - `Portfólio de Receitas`: `https://github.com/LFelipeRamos/Portfolio_de_Receitas` (Node.js, Express, PostgreSQL, MongoDB, Docker)
  - `SGRIF`: `https://github.com/LFelipeRamos/sgrif` (PHP, MySQL, PDO, Bootstrap — IFPR Campus Jacarezinho)
  - `GrafoSUS`: `https://github.com/LFelipeRamos/GrafoSUS` (C, weighted directed graphs, DFS + backtracking, BFS)
- **Production institutional work (internal/private):**
  - `Sistema Apoio` — UTFPR DIPROSI/COGETI (PHP, PostgreSQL, Docker, multi-department institutional operations; no public URL or screenshots).
- **Profile photo (user-requested):**
  - GitHub avatar of `LFelipeRamos`: `public/avatar.jpg` (460×460, fetched from `https://avatars.githubusercontent.com/u/142407961?v=4`) — must be included visibly in the portfolio hero/identity area.
- **Direct contact channels:**
  - Email: `lframoscontato@gmail.com`
  - LinkedIn: `https://www.linkedin.com/in/luizfelipefernanderamos/`
  - GitHub: `https://github.com/LFelipeRamos`
- **Explicit absences (never fabricate):** no PDF resume/CV, no client testimonials, no invented user metrics or uptime percentages, no screenshots of internal UTFPR `Apoio` screens.

## Product Principles

1. **Artifacts lead, chrome recedes:** Every real shipped screen, code link, and architectural fact earns attention before decorative framing.
2. **Proof over self-rating:** Every technology listed in the stack traces directly back to real shipped projects or production systems.
3. **Honest scope and provenance:** Distinguish production work, solo apps, partner projects, and group academic prototypes transparently, and clearly separate clickable actions from private-code status.
4. **Effortless scanning across desktop and mobile:** Keep the first viewport decisive, prevent visual duplication across adjacent sections, and preserve clean reading rhythm and keyboard/touch ergonomics at every breakpoint.

## Accessibility & Inclusion

- WCAG AA contrast (≥4.5:1 normal text, ≥3:1 large text/UI) across both dark and light themes, including all technical diagrams and project visuals.
- Semantic HTML landmarks, working skip link, consistent keyboard focus order (matching visual order on mobile — WCAG 2.4.3), `aria-live="polite"` feedback for clipboard actions, proper button/toggle ARIA semantics, `>=44×44px` interactive touch targets on mobile, and `prefers-reduced-motion` compliance.
