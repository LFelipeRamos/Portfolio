export type ProjectVisual =
  'catalog' | 'relations' | 'reservation' | 'tree' | 'api' | 'classes';

export interface Project {
  name: string;
  shortName: string;
  description: string;
  technicalNote: string;
  repository: string;
  demo?: string;
  technologies: string[];
  category: string;
  status: string;
  visual: ProjectVisual;
  highlights: string[];
}
