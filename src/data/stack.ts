export interface StackGroup {
  label: string;
  index: string;
  description: string;
  technologies: string[];
}

export const stackGroups: StackGroup[] = [
  {
    index: '01',
    label: 'Interface',
    description: 'Produtos e protótipos com foco em fluxo, clareza e responsividade.',
    technologies: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'SCSS', 'HTML/CSS'],
  },
  {
    index: '02',
    label: 'Backend',
    description: 'APIs e sistemas de domínio com autenticação e regras de acesso.',
    technologies: ['Node.js', 'Express', 'PHP', 'Java'],
  },
  {
    index: '03',
    label: 'Dados',
    description: 'Modelos relacionais, associações e consultas para sustentar os fluxos.',
    technologies: ['PostgreSQL', 'MySQL', 'MongoDB', 'Sequelize', 'PDO'],
  },
  {
    index: '04',
    label: 'Fundamentos & entrega',
    description:
      'Estruturas, documentação e ambientes reproduzíveis quando o projeto pede.',
    technologies: ['C++', 'C', 'Docker', 'Maven', 'UML'],
  },
];
