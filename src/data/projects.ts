import type { Project } from '../types/project';

export const featuredProjects: Project[] = [
  {
    name: 'Games2U',
    shortName: 'games2u',
    category: 'produto digital',
    status: 'protótipo publicado',
    description:
      'Plataforma de aluguel e delivery de jogos de tabuleiro, pensada para transformar uma ideia de serviço em uma jornada de produto completa.',
    technicalNote:
      'O protótipo percorre catálogo, detalhe do jogo, período de aluguel, endereço, pagamento e confirmação. O repositório também registra requisitos, histórias de usuário e diagramas UML.',
    repository: 'https://github.com/LFelipeRamos/Games2U',
    demo: 'https://games2you.vercel.app',
    technologies: ['Next.js', 'TypeScript', 'SCSS', 'UML'],
    visual: 'catalog',
    highlights: ['catálogo + detalhe', 'preço por período', 'fluxo de checkout'],
  },
  {
    name: 'Portfólio de Receitas',
    shortName: 'receitas',
    category: 'full-stack & dados',
    status: 'aplicação com Docker',
    description:
      'Sistema para organizar receitas, alunos, categorias, habilidades e comentários, com diferentes níveis de acesso para visitantes, alunos e administradores.',
    technicalNote:
      'A API Express combina Sequelize/PostgreSQL para entidades relacionais e MongoDB para comentários. Sessões, bcrypt, relações N:N, filtros, edição e relatório de habilidades completam o produto.',
    repository: 'https://github.com/LFelipeRamos/Portfolio_de_Receitas',
    technologies: ['React', 'Express', 'PostgreSQL', 'MongoDB', 'Docker'],
    visual: 'relations',
    highlights: ['sessão + permissões', 'dois bancos', 'relatório de habilidades'],
  },
  {
    name: 'SGRIF',
    shortName: 'sgrif',
    category: 'sistema de domínio',
    status: 'projeto acadêmico',
    description:
      'Sistema de gerenciamento de reservas para o IFPR — Campus Jacarezinho, conectando usuários, salas, equipamentos e ocorrências.',
    technicalNote:
      'A aplicação PHP separa controllers, DAOs e models, usa PDO com consultas parametrizadas e entrega telas Bootstrap/JavaScript para reservas e inventário de equipamentos.',
    repository: 'https://github.com/LFelipeRamos/sgrif',
    technologies: ['PHP', 'MySQL', 'PDO', 'Bootstrap'],
    visual: 'reservation',
    highlights: ['reservas de salas', 'equipamentos por sala', 'CRUD estruturado'],
  },
  {
    name: 'Árvore de Alunos',
    shortName: 'abb',
    category: 'fundamentos',
    status: 'concluído',
    description:
      'Aplicação de terminal que cadastra alunos em uma árvore binária de busca ordenada pelo nome.',
    technicalNote:
      'Além de inserir e buscar, o programa percorre a árvore em ordem alfabética e calcula quantidade de nós e altura — um recorte direto de estrutura de dados e recursão.',
    repository: 'https://github.com/LFelipeRamos/Arvore-Alunos',
    technologies: ['C++', 'ABB', 'Recursão'],
    visual: 'tree',
    highlights: ['inserção ordenada', 'busca recursiva', 'altura da árvore'],
  },
];

export const experiments: Project[] = [
  {
    name: 'Mini Sistema de Pessoas',
    shortName: 'pessoas-api',
    category: 'API REST',
    status: 'experimento',
    description:
      'API Express com Sequelize e PostgreSQL para cadastro, filtro por nome e idade, ordenação e paginação de pessoas.',
    technicalNote:
      'Um exercício curto focado em consulta parametrizada e desenho de endpoints.',
    repository: 'https://github.com/LFelipeRamos/Mini_Sistem_AV1',
    technologies: ['Node.js', 'Express', 'Sequelize'],
    visual: 'api',
    highlights: ['filtros', 'ordenação', 'paginação'],
  },
  {
    name: 'Hospital',
    shortName: 'hospital-java',
    category: 'orientação a objetos',
    status: 'experimento',
    description:
      'Modelo de sistema hospitalar em Java com pessoas, pacientes, médicos e consultas.',
    technicalNote:
      'O projeto explicita herança, interface Listavel e exceções próprias para validações de idade e CRM.',
    repository: 'https://github.com/LFelipeRamos/Hospital',
    technologies: ['Java', 'Maven', 'OOP'],
    visual: 'classes',
    highlights: ['herança', 'interfaces', 'exceções'],
  },
];
