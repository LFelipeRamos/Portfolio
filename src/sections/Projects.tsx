import { Icon } from '../components/Icon';
import { ProjectCard } from '../components/ProjectCard';
import { SectionIntro } from '../components/SectionIntro';
import { experiments, featuredProjects } from '../data/projects';

export function Projects() {
  return (
    <section className="section-block" id="projetos" aria-labelledby="projects-title">
      <div className="container">
        <SectionIntro
          title="Projetos em destaque"
          description="Quatro entregas principais cobrindo produto PWA offline-first, proxy serverless para API externa, backend híbrido em Docker e sistema institucional em PHP."
          titleId="projects-title"
        />

        <div className="featured-grid">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.shortName} project={project} />
          ))}
        </div>

        <div className="archive-block">
          <div className="archive-block__head">
            <h3>Outros recortes</h3>
            <p>
              Visualizações de algoritmos, estruturas de dados em C e protótipo acadêmico.
            </p>
          </div>

          <div className="archive-list">
            {experiments.map((project) => (
              <article
                key={project.shortName}
                id={project.anchorId}
                className="archive-row"
              >
                <div className="archive-row__thumb">
                  {project.previewImage ? (
                    <img
                      src={project.previewImage}
                      alt={project.previewAlt ?? `Prévia de ${project.name}`}
                      width={1280}
                      height={800}
                      loading="eager"
                      decoding="sync"
                    />
                  ) : (
                    <div className="archive-row__icon-box" aria-hidden="true">
                      <Icon name="terminal" size={22} />
                      <span>C · Grafos</span>
                    </div>
                  )}
                </div>

                <div className="archive-row__info">
                  <div className="archive-row__title-line">
                    <h4>{project.name}</h4>
                    <span className="archive-row__context">{project.context}</span>
                  </div>
                  <p>{project.description}</p>
                  <ul className="tag-list" aria-label={`Tecnologias em ${project.name}`}>
                    {project.technologies.map((tech) => (
                      <li key={tech}>{tech}</li>
                    ))}
                  </ul>
                </div>

                <div className="archive-row__actions">
                  {project.demo ? (
                    <a
                      className="btn btn--ghost btn--sm"
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>{project.demoLabel ?? 'Abrir'}</span>
                      <Icon name="arrowUpRight" size={14} />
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
                      <span>Código</span>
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
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
