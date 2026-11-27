# Luiz Felipe Ramos — Portfólio

Portfólio pessoal de [Luiz Felipe Ramos](https://github.com/LFelipeRamos) — desenvolvedor web e estagiário em Sistemas na UTFPR (DIPROSI/COGETI).

## Projetos em destaque

- **Dice & Dragons** — app web de RPG com fichas, rolagens e fluxo interativo.
- **MolTox** — aplicação web com busca e proxy serverless para consulta de compostos químicos.
- **Portfólio de Receitas** — aplicação full-stack com React, Express, PostgreSQL, MongoDB, sessões, permissões e Docker.
- **SGRIF** — sistema PHP/MySQL de reservas, salas e equipamentos organizado em controller, DAO e model.

Também inclui recortes de **Fibonacci Interativo**, **GrafoSUS** e **Games2U**.

## Stack

- React 19 + TypeScript
- Vite
- CSS com tokens para dark/light mode
- Capturas reais em `public/previews/` e diagramas SVG locais
- ESLint + Prettier

## Desenvolvimento local

Requer Bun ou Node.js 20+.

```bash
bun install
bun run dev
```

Comandos de qualidade:

```bash
bun run format       # formata o projeto
bun run format:check # verifica formatação
bun run lint         # verifica regras ESLint
bun run typecheck    # verifica TypeScript
bun run build        # gera dist/
```

## Deploy

### Cloudflare Pages

Configure no Cloudflare Pages (ou via `wrangler pages deploy dist`):

- **Build command:** `npm run build` (ou `bun run build`)
- **Output directory:** `dist`

O arquivo `public/_headers` define os headers de segurança e cache para assets estáticos.

### GitHub Pages

O workflow [`deploy.yml`](.github/workflows/deploy.yml) gera `dist` e publica a branch `main` usando GitHub Pages. No build do GitHub Actions a base usa `/Portfolio/`; em desenvolvimento e Cloudflare Pages a base é `/`.
