export type ProjectVisualKind = 'image' | 'relations' | 'reservation' | 'graph';

export interface Project {
  figure: string;
  anchorId: string;
  name: string;
  shortName: string;
  context: string;
  category: string;
  status: string;
  description: string;
  technicalNote: string;
  repository?: string;
  demo?: string;
  demoLabel?: string;
  previewImage?: string;
  previewAlt?: string;
  previewUrlLabel?: string;
  technologies: string[];
  visual: ProjectVisualKind;
  highlights: string[];
}
