import type { Project } from '../types/project';

export const featuredProjects: Project[] = [
  {
    figure: 'FIG. 02',
    anchorId: 'fig-dice-dragons',
    name: 'Dice & Dragons',
    shortName: 'dice-dragons',
    context: 'Projeto pessoal · 2026',
    category: 'PWA offline-first',
    status: 'app publicado',
    description:
      'Aplicação offline-first para criação de fichas e consulta de regras de D&D 5e (edições 2014 e 2024), projetada para abrir rápido e operar sem depender de servidor.',
    technicalNote:
      'Construído em React 19, TypeScript e Vite com persistência local via IndexedDB (Dexie), catálogo fatiado em chunks versionados, tradução PT-BR e suíte automatizada com Vitest e Playwright.',
    demo: 'https://dice-dragons.vercel.app',
    demoLabel: 'Abrir app',
    previewImage: './previews/dices-dragons.jpg',
    previewAlt: 'Interface publicada do aplicativo Dice & Dragons com criação de fichas',
    previewUrlLabel: 'dice-dragons.vercel.app',
    technologies: ['React 19', 'TypeScript', 'IndexedDB', 'PWA'],
    visual: 'image',
    highlights: ['offline-first', 'catálogo em chunks', 'Vitest + Playwright'],
  },
  {
    figure: 'FIG. 03',
    anchorId: 'fig-moltox',
    name: 'MolTox',
    shortName: 'moltox',
    context: 'UTFPR · em parceria · 2026',
    category: 'Full-stack & proxy REST',
    status: 'demo publicada',
    description:
      'Aplicação web que consulta compostos farmacêuticos similares e reúne artigos e pesquisas relacionadas a partir da API Cure Cancer With AI.',
    technicalNote:
      'Como a API externa exige chave privada e bloqueia CORS no navegador, as chamadas passam por funções serverless (api/) atuando como proxy seguro; a busca usa react-hook-form com forwardRef.',
    repository: 'https://github.com/LFelipeRamos/MolTox',
    demo: 'https://mol-tox.vercel.app',
    demoLabel: 'Abrir demo',
    previewImage: './previews/moltox.jpg',
    previewAlt: 'Interface do MolTox exibindo resultados reais para a busca por aspirin',
    previewUrlLabel: 'mol-tox.vercel.app',
    technologies: ['React', 'Serverless', 'REST API', 'react-hook-form'],
    visual: 'image',
    highlights: ['proxy sem expor chave', 'busca farmacêutica', 'CORS resolvido'],
  },
  {
    figure: 'FIG. 04',
    anchorId: 'fig-receitas',
    name: 'Portfólio de Receitas',
    shortName: 'receitas',
    context: 'UTFPR · Backend',
    category: 'Backend híbrido & Docker',
    status: 'Docker pronto',
    description:
      'Sistema web para organizar receitas, alunos, categorias, habilidades e comentários, com controle de acesso para visitantes, alunos e administradores.',
    technicalNote:
      'API Express com sessões e senhas via bcrypt. Entidades relacionais e vínculos N:N ficam no PostgreSQL (Sequelize), enquanto comentários usam MongoDB, tudo containerizado com Docker.',
    repository: 'https://github.com/LFelipeRamos/Portfolio_de_Receitas',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Docker'],
    visual: 'relations',
    highlights: ['sessão + papéis', 'PostgreSQL + MongoDB', 'relatório de habilidades'],
  },
  {
    figure: 'FIG. 05',
    anchorId: 'fig-sgrif',
    name: 'SGRIF',
    shortName: 'sgrif',
    context: 'IFPR Campus Jacarezinho',
    category: 'Sistema de domínio',
    status: 'código público',
    description:
      'Sistema de reservas de salas, inventário de equipamentos por espaço e registro de ocorrências desenvolvido para o IFPR Campus Jacarezinho.',
    technicalNote:
      'Aplicação PHP estruturada em controllers, models e DAOs usando PDO com consultas parametrizadas, cobrindo cadastro, consulta e edição de reservas e patrimônio.',
    repository: 'https://github.com/LFelipeRamos/sgrif',
    technologies: ['PHP', 'MySQL', 'PDO', 'Bootstrap'],
    visual: 'reservation',
    highlights: ['reservas de salas', 'equipamentos por espaço', 'DAOs com PDO'],
  },
];

export const experiments: Project[] = [
  {
    figure: 'FIG. 06',
    anchorId: 'fig-fibonacci',
    name: 'Fibonacci Interativo',
    shortName: 'fibonacci',
    context: 'UTFPR · com Iandê Richalski · 2026',
    category: 'Visualização & algoritmos',
    status: 'publicado',
    description:
      'Página interativa que compara recursão simples (árvore de chamadas repetidas) e programação dinâmica (tabela e espiral de Fibonacci) passo a passo.',
    technicalNote:
      'HTML, CSS e JavaScript puros sem dependências externas, publicado na Cloudflare Pages.',
    demo: 'https://fibonacci-interativo.pages.dev/',
    demoLabel: 'Abrir página',
    previewImage: './previews/fibonacci.jpg',
    previewAlt:
      'Visualização interativa comparando recursão e programação dinâmica em Fibonacci',
    previewUrlLabel: 'fibonacci-interativo.pages.dev',
    technologies: ['JavaScript', 'HTML/CSS', 'Algoritmos'],
    visual: 'image',
    highlights: ['recursão vs. DP', 'espiral interativa', 'zero dependências'],
  },
  {
    figure: 'FIG. 07',
    anchorId: 'fig-grafosus',
    name: 'GrafoSUS',
    shortName: 'grafosus',
    context: 'UTFPR · Estruturas de Dados · 2026',
    category: 'Estruturas de dados em C',
    status: 'código público',
    description:
      'Simulação em C de rede de encaminhamento de pacientes entre unidades de saúde com grafo direcionado ponderado, DFS com backtracking e BFS.',
    technicalNote:
      'Listas de adjacência, escolha interativa da unidade de origem e exibição dos caminhos percorridos entre UBS, UPA e hospitais.',
    repository: 'https://github.com/LFelipeRamos/GrafoSUS',
    technologies: ['C', 'Grafos', 'DFS / BFS'],
    visual: 'graph',
    highlights: ['listas de adjacência', 'DFS + backtracking', 'BFS com fila'],
  },
  {
    figure: 'FIG. 08',
    anchorId: 'fig-games2u',
    name: 'Games2U',
    shortName: 'games2u',
    context: 'UTFPR · equipe de 4 · protótipo',
    category: 'Protótipo acadêmico',
    status: 'demo publicada',
    description:
      'Protótipo em equipe de plataforma de aluguel de jogos de tabuleiro com catálogo, cálculo por período, endereço, checkout simulado e documentação UML.',
    technicalNote:
      'Projeto acadêmico desenvolvido em grupo de quatro integrantes utilizando Next.js, TypeScript e SCSS.',
    repository: 'https://github.com/LFelipeRamos/Games2U',
    demo: 'https://games2you.vercel.app',
    demoLabel: 'Abrir protótipo',
    previewImage: './previews/games2u.jpg',
    previewAlt: 'Tela inicial do protótipo Games2U para aluguel de jogos de tabuleiro',
    previewUrlLabel: 'games2you.vercel.app',
    technologies: ['Next.js', 'TypeScript', 'SCSS', 'UML'],
    visual: 'image',
    highlights: ['catálogo + checkout simulado', 'requisitos + UML'],
  },
];
