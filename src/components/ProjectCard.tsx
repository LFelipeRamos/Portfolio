import { Icon } from './Icon';
import { ProjectVisual } from './ProjectVisual';
import type { Project } from '../types/project';

interface ProjectCardProps {
  project: Project;
  variant?: 'hero' | 'wide' | 'standard' | 'experiment';
}

export function ProjectCard({ project, variant = 'standard' }: ProjectCardProps) {
  return (
    <article className={`project-card project-card--${variant}`}>
      <ProjectVisual kind={project.visual} />
      <div className="project-card__body">
        <div className="project-card__topline">
          <span className="project-card__category">{project.category}</span>
          <span className="project-card__status">
            <i /> {project.status}
          </span>
        </div>
        <h3>{project.name}</h3>
        <p className="project-card__description">{project.description}</p>
        <p className="project-card__note">{project.technicalNote}</p>
        <ul className="project-highlights" aria-label={`Destaques de ${project.name}`}>
          {project.highlights.map((highlight) => (
            <li key={highlight}>
              <Icon name="check" size={13} /> {highlight}
            </li>
          ))}
        </ul>
        <div className="project-card__footer">
          <div className="tag-list" aria-label={`Tecnologias de ${project.name}`}>
            {project.technologies.map((technology) => (
              <span className="tag" key={technology}>
                {technology}
              </span>
            ))}
          </div>
          <div className="project-links">
            <a href={project.repository} target="_blank" rel="noreferrer">
              <Icon name="github" size={15} />
              Código
            </a>
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer">
                Demo <Icon name="arrowUpRight" size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
