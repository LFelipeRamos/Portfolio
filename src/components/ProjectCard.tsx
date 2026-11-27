import { Icon } from './Icon';
import { ProjectVisual } from './ProjectVisual';
import type { Project } from '../types/project';

interface ProjectCardProps {
  project: Project;
  variant: 'featured' | 'secondary';
}

export function ProjectCard({ project, variant }: ProjectCardProps) {
  return (
    <article id={project.anchorId} className={`plate-card plate-card--${variant}`}>
      <ProjectVisual project={project} />

      <div className="plate-card__body">
        <div className="plate-card__head">
          <h3>{project.name}</h3>
          <span className="plate-card__status">{project.status}</span>
        </div>

        <p className="plate-card__context">
          {project.category} · {project.context}
        </p>

        <p className="plate-card__description">{project.description}</p>

        {variant === 'featured' ? (
          <details className="spec-disclosure">
            <summary>
              <span>Especificação técnica</span>
              <Icon name="chevronDown" size={16} className="spec-disclosure__chevron" />
            </summary>
            <div className="spec-disclosure__content">
              <p>{project.technicalNote}</p>
              <ul className="spec-highlights">
                {project.highlights.map((item) => (
                  <li key={item}>
                    <Icon name="check" size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </details>
        ) : null}

        <ul className="plate-tags" aria-label={`Tecnologias usadas em ${project.name}`}>
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="plate-actions">
          {project.demo ? (
            <a
              className="plate-btn plate-btn--primary"
              href={project.demo}
              target="_blank"
              rel="noreferrer"
            >
              <span>{project.demoLabel ?? 'Abrir demo'}</span>
              <Icon name="arrowUpRight" size={15} />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          ) : null}

          {project.repository ? (
            <a
              className="plate-btn plate-btn--secondary"
              href={project.repository}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="github" size={15} />
              <span>Ver código</span>
              <Icon name="arrowUpRight" size={14} />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          ) : (
            <span className="plate-private-note">
              <Icon name="lock" size={14} />
              <span>Código privado</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
