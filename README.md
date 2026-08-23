# Luiz Felipe Ramos — portfólio

Portfólio pessoal baseado nos repositórios públicos de [LFelipeRamos](https://github.com/LFelipeRamos). A experiência apresenta o trabalho como um conjunto de problemas reais: produto e fluxos de uso, APIs, dados, sistemas de domínio e fundamentos de programação.

## Proposta

O conteúdo foi curado a partir da investigação dos repositórios públicos, READMEs, configurações e código. Os projetos principais são:

- **Games2U** — protótipo Next.js/TypeScript para aluguel e delivery de jogos, com requisitos, histórias de usuário, UML e fluxo de checkout.
- **Portfólio de Receitas** — aplicação full-stack com React, Express, PostgreSQL, MongoDB, sessões, permissões e Docker.
- **SGRIF** — sistema PHP/MySQL de reservas, salas e equipamentos organizado em controller, DAO e model.
- **Árvore de Alunos** — aplicação C++ com árvore binária de busca, inserção, busca, percurso em ordem, quantidade e altura.

Também há recortes menores de API REST em Node/Express/Sequelize e orientação a objetos em Java.

## Stack do portfólio

- React 19 + TypeScript
- Vite
- CSS moderno com tokens para dark/light mode
- SVG e CSS próprios para a identidade visual, sem imagens externas
- ESLint + Prettier

Não há dependência de API privada em runtime. O perfil do GitHub é transformado em JSON durante a atualização dos dados.

## Desenvolvimento local

Requer Node.js 20 ou superior.

```bash
npm ci
npm run dev
```

O servidor de desenvolvimento abre em `http://localhost:5173`.

Comandos de qualidade:

```bash
npm run format       # formata o projeto
npm run format:check # verifica formatação
npm run lint         # verifica regras ESLint
npm run typecheck    # verifica TypeScript
npm run build        # gera dist/
```

Não há testes automatizados configurados neste repositório no momento; o build inclui a verificação de tipos.

## Atualizar dados públicos do GitHub

O conteúdo editorial dos projetos fica em `src/data/projects.ts`. Os dados de perfil, repositórios recentes e linguagens recorrentes ficam em `src/data/github.generated.json`.

Para consultar novamente a API pública e atualizar o JSON:

```bash
npm run update:github
```

Por padrão, o script consulta `LFelipeRamos`. Para outro perfil público, use:

```bash
GITHUB_USERNAME=outro-usuario npm run update:github
```

Um `GITHUB_TOKEN` opcional pode ser usado apenas no processo local para aumentar o limite da API. Ele não é incluído no bundle nem necessário para o site publicado.

## Estrutura

```text
src/
  components/  # ícones, introduções, visuais e cards reutilizáveis
  data/        # projetos, stack e snapshot público do GitHub
  hooks/       # preferência persistente de tema
  sections/    # header, hero, projetos, sobre, stack e footer
  styles/      # tokens, temas, layout e responsividade
  types/       # contratos dos dados
scripts/
  update-github-data.mjs
public/
  favicon.svg
  robots.txt
```

## Temas e acessibilidade

- Dark mode e light mode têm paletas próprias, não são apenas inversões.
- A preferência inicial segue `prefers-color-scheme`.
- A escolha manual é salva em `localStorage` com a chave `portfolio-theme`.
- Há skip link, foco visível, landmarks semânticos e `prefers-reduced-motion`.
- O conteúdo visual abstrato é gerado localmente com CSS e SVG.

## Deploy

### GitHub Pages

O workflow [`deploy.yml`](.github/workflows/deploy.yml) gera `dist` e publica a branch `main` usando GitHub Pages. No repositório, ative **Settings → Pages → Source: GitHub Actions** e faça push para `main`.

O build de Actions usa automaticamente a base `/Portfolio/`; em desenvolvimento e Vercel a base é `/`.

### Vercel

Importe o repositório na Vercel com:

```text
Build command: npm run build
Output directory: dist
```

Não são necessárias variáveis de ambiente para renderizar o portfólio.
