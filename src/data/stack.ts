export interface ProofLink {
  label: string;
  href: string;
}

export interface StackGroup {
  id: string;
  label: string;
  description: string;
  technologies: string[];
  proofLinks: ProofLink[];
}

export const stackGroups: StackGroup[] = [
  {
    id: 'backend',
    label: 'Backend & Sistemas',
    description:
      'Regras de negócio, autenticação, rotas e manutenção contínua de código em produção.',
    technologies: ['PHP', 'Node.js', 'Express'],
    proofLinks: [
      { label: 'Sistema Apoio (UTFPR)', href: '#experiencia' },
      { label: 'Portfólio de Receitas', href: '#receitas' },
      { label: 'SGRIF', href: '#sgrif' },
    ],
  },
  {
    id: 'dados',
    label: 'Dados & Persistência',
    description:
      'Modelagem relacional, consultas parametrizadas, documentos e armazenamento offline no navegador.',
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'IndexedDB'],
    proofLinks: [
      { label: 'Sistema Apoio', href: '#experiencia' },
      { label: 'Receitas', href: '#receitas' },
      { label: 'SGRIF', href: '#sgrif' },
      { label: 'Dice & Dragons', href: '#dice-dragons' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend & Interfaces',
    description:
      'SPAs, PWAs e visualizações didáticas com foco em legibilidade, responsividade e controle de estado.',
    technologies: ['React', 'TypeScript', 'Vite', 'Next.js'],
    proofLinks: [
      { label: 'Dice & Dragons', href: '#dice-dragons' },
      { label: 'MolTox', href: '#moltox' },
      { label: 'Fibonacci', href: '#fibonacci' },
      { label: 'Games2U', href: '#games2u' },
    ],
  },
  {
    id: 'infra',
    label: 'Infraestrutura & Base',
    description:
      'Ambientes reproduzíveis em containers, testes automatizados de ponta a ponta e fundamentos em C.',
    technologies: ['Docker', 'Vitest', 'Playwright', 'C'],
    proofLinks: [
      { label: 'UTFPR (Apoio)', href: '#experiencia' },
      { label: 'Dice & Dragons', href: '#dice-dragons' },
      { label: 'Receitas', href: '#receitas' },
      { label: 'GrafoSUS', href: '#grafosus' },
    ],
  },
];
