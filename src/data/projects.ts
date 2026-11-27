import type { Project } from '../types/project';

export const featuredProjects: Project[] = [
  {
    name: 'Dice & Dragons',
    shortName: 'dice-dragons',
    context: 'Projeto pessoal · 2026',
    category: 'produto PWA',
    status: 'app publicado',
    description:
      'Aplicação offline-first para criação de fichas e consulta de regras de D&D 5e (edições 2014 e 2024), projetada para abrir rápido e funcionar sem depender de servidor.',
    technicalNote:
      'Construído em React 19, TypeScript e Vite com persistência local via IndexedDB (Dexie), catálogo fatiado em chunks versionados, pipeline de tradução PT-BR e testes automatizados com Vitest e Playwright.',
    demo: 'https://dice-dragons.vercel.app',
    demoLabel: 'Abrir app',
    previewImage: './previews/dices-dragons.jpg',
    previewAlt: 'Interface publicada do aplicativo Dice & Dragons',
    previewUrlLabel: 'dice-dragons.vercel.app',
    technologies: ['React 19', 'TypeScript', 'Vite', 'IndexedDB', 'PWA'],
    visual: 'image',
    highlights: ['offline-first', 'catálogo em chunks', 'Vitest + Playwright'],
  },
  {
    name: 'MolTox',
    shortName: 'moltox',
    context: 'UTFPR · em parceria · 2026',
    category: 'full-stack & APIs',
    status: 'demo publicada',
    description:
      'Ferramenta web que busca compostos farmacêuticos similares e exibe artigos, pesquisas e notícias relacionadas a partir da API Cure Cancer With AI.',
    technicalNote:
      'Como a API externa exige chave privada e bloqueia CORS no navegador, as chamadas passam por funções serverless (api/) atuando como proxy seguro; a busca usa react-hook-form com forwardRef.',
    repository: 'https://github.com/LFelipeRamos/MolTox',
    demo: 'https://mol-tox.vercel.app',
    demoLabel: 'Abrir demo',
    previewImage: './previews/moltox.jpg',
    previewAlt: 'Interface publicada da aplicação MolTox',
    previewUrlLabel: 'mol-tox.vercel.app',
    technologies: ['React', 'Serverless', 'REST API', 'react-hook-form'],
    visual: 'image',
    highlights: ['proxy sem expor chave', 'busca farmacêutica', 'CORS resolvido'],
  },
  {
    name: 'Portfólio de Receitas',
    shortName: 'receitas',
    context: 'UTFPR · disciplina de Backend',
    category: 'backend & dados',
    status: 'Docker pronto',
    description:
      'Sistema web para organizar receitas, alunos, categorias, habilidades e comentários, com controle de acesso para visitantes, alunos e administradores.',
    technicalNote:
      'API Express com sessões e senhas via bcrypt. Entidades relacionais e vínculos N:N ficam no PostgreSQL (Sequelize), enquanto comentários usam MongoDB — tudo containerizado com Docker.',
    repository: 'https://github.com/LFelipeRamos/Portfolio_de_Receitas',
    technologies: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Docker'],
    visual: 'relations',
    highlights: ['sessão + papéis', 'PostgreSQL + MongoDB', 'relatório de habilidades'],
  },
  {
    name: 'SGRIF',
    shortName: 'sgrif',
    context: 'IFPR Campus Jacarezinho',
    category: 'sistema de domínio',
    status: 'código público',
    description:
      'Sistema de gerenciamento de reservas de salas, inventário de equipamentos por espaço e registro de ocorrências para o IFPR Campus Jacarezinho.',
    technicalNote:
      'Aplicação PHP com separação entre controllers, models e DAOs usando PDO com consultas parametrizadas, entregando cadastro, consulta e edição de reservas e equipamentos.',
    repository: 'https://github.com/LFelipeRamos/sgrif',
    technologies: ['PHP', 'MySQL', 'PDO', 'Bootstrap'],
    visual: 'reservation',
    highlights: ['reservas de salas', 'equipamentos por espaço', 'DAOs com PDO'],
  },
];

export const experiments: Project[] = [
  {
    name: 'Fibonacci Interativo',
    shortName: 'fibonacci',
    context: 'UTFPR · com Iandê Richalski · 2026',
    category: 'visualização & algoritmos',
    status: 'publicado',
    description:
      'Página interativa que compara recursão simples (árvore de chamadas repetidas) e programação dinâmica (tabela e espiral de Fibonacci) passo a passo.',
    technicalNote:
      'HTML, CSS e JavaScript puros sem dependências externas, publicado na Cloudflare Pages.',
    demo: 'https://fibonacci-interativo.pages.dev/',
    demoLabel: 'Abrir página',
    previewImage: './previews/fibonacci.jpg',
    previewAlt: 'Visualização interativa da sequência e espiral de Fibonacci',
    previewUrlLabel: 'fibonacci-interativo.pages.dev',
    technologies: ['JavaScript', 'HTML/CSS', 'Algoritmos'],
    visual: 'image',
    highlights: ['recursão vs. DP', 'espiral interativa', 'zero dependências'],
  },
  {
    name: 'GrafoSUS',
    shortName: 'grafosus',
    context: 'UTFPR · Estruturas de Dados · 2026',
    category: 'estruturas de dados',
    status: 'código público',
    description:
      'Simulação em C de uma rede de encaminhamento de pacientes entre unidades de saúde usando grafo direcionado ponderado, DFS com backtracking e BFS.',
    technicalNote:
      'Implementação com listas de adjacência, escolha interativa de origem e exibição dos caminhos percorridos.',
    repository: 'https://github.com/LFelipeRamos/GrafoSUS',
    technologies: ['C', 'Grafos', 'DFS / BFS'],
    visual: 'graph',
    highlights: ['listas de adjacência', 'DFS + backtracking', 'BFS com fila'],
  },
  {
    name: 'Games2U',
    shortName: 'games2u',
    context: 'UTFPR · equipe de 4 · protótipo',
    category: 'protótipo web',
    status: 'demo publicada',
    description:
      'Protótipo de plataforma de aluguel de jogos de tabuleiro cobrindo catálogo, cálculo por período, endereço e checkout simulado, com documentação de requisitos e UML.',
    technicalNote:
      'Projeto acadêmico desenvolvido em grupo de quatro integrantes usando Next.js, TypeScript e SCSS.',
    repository: 'https://github.com/LFelipeRamos/Games2U',
    demo: 'https://games2you.vercel.app',
    demoLabel: 'Abrir protótipo',
    previewImage: './previews/games2u.jpg',
    previewAlt: 'Tela inicial do protótipo Games2U',
    previewUrlLabel: 'games2you.vercel.app',
    technologies: ['Next.js', 'TypeScript', 'SCSS', 'UML'],
    visual: 'image',
    highlights: ['catálogo + checkout simulado', 'requisitos + UML'],
  },
];
