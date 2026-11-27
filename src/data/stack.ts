export interface StackGroup {
  label: string;
  index: string;
  description: string;
  usedIn: string;
  technologies: string[];
}

export const stackGroups: StackGroup[] = [
  {
    index: '01',
    label: 'Backend & Sistemas',
    description:
      'Regras de negócio, autenticação, rotas e manutenção de código em produção.',
    usedIn: 'Sistema Apoio (UTFPR), Portfólio de Receitas e SGRIF',
    technologies: ['PHP', 'Node.js', 'Express'],
  },
  {
    index: '02',
    label: 'Dados & Persistência',
    description:
      'Modelagem relacional, consultas parametrizadas, documentos e armazenamento offline.',
    usedIn: 'Apoio (UTFPR), Receitas, SGRIF e Dice & Dragons',
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'IndexedDB'],
  },
  {
    index: '03',
    label: 'Frontend & Interfaces',
    description:
      'SPAs, PWAs e visualizações focadas em legibilidade, responsividade e fluxo.',
    usedIn: 'Dice & Dragons, MolTox, Games2U e Fibonacci',
    technologies: ['React', 'TypeScript', 'Vite', 'Next.js'],
  },
  {
    index: '04',
    label: 'Infraestrutura & Base',
    description:
      'Ambientes reproduzíveis, testes automatizados e fundamentos de computação.',
    usedIn: 'UTFPR, Dice & Dragons, Receitas e GrafoSUS',
    technologies: ['Docker', 'Playwright', 'C'],
  },
];
