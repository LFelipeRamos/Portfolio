import { Icon } from './Icon';
import { ProjectVisual } from './ProjectVisual';
import type { Project } from '../types/project';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article id={project.anchorId} className="project-card">
      <ProjectVisual project={project} />

      <div className="project-card__body">
        <div className="project-card__head">
          <h3>{project.name}</h3>
          <span className="status-label">{project.status}</span>
        </div>

        <p className="project-card__meta">
          {project.category} · {project.context}
        </p>

        <p className="project-card__desc">{project.description}</p>

        <details className="tech-details">
          <summary>
            <span>Detalhes técnicos</span>
            <Icon name="chevronDown" size={16} className="tech-details__chevron" />
          </summary>
          <div className="tech-details__body">
            <p>{project.technicalNote}</p>
            <ul className="tech-details__highlights">
              {project.highlights.map((item) => (
                <li key={item}>
                  <Icon name="check" size={14} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </details>

        <ul className="tag-list" aria-label={`Tecnologias em ${project.name}`}>
          {project.technologies.map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>

        <div className="project-card__actions">
          {project.demo ? (
            <a
              className="btn btn--primary btn--sm"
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
              className="btn btn--ghost btn--sm"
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
            <span className="private-note">
              <Icon name="lock" size={14} />
              <span>Código privado</span>
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
