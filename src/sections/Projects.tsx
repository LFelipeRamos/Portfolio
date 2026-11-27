import { SectionIntro } from '../components/SectionIntro';
import { ProjectCard } from '../components/ProjectCard';
import { featuredProjects, experiments } from '../data/projects';

export function Projects() {
  return (
    <section
      className="section-shell projects-section"
      id="projetos"
      aria-labelledby="projects-title"
    >
      <SectionIntro
        index="01"
        eyebrow="entregas selecionadas"
        title="Projetos em destaque"
        titleId="projects-title"
        description="Quatro sistemas que cobrem produto offline-first, integração segura de APIs, bancos relacionais e modelagem de domínio."
      />
      <div className="projects-grid">
        {featuredProjects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            variant={index === 0 ? 'hero' : index === 1 ? 'wide' : 'standard'}
          />
        ))}
      </div>

      <div className="experiments-block">
        <div className="experiments-block__heading">
          <div>
            <p className="eyebrow">outros recortes</p>
            <h3>Visualizações, algoritmos e protótipos</h3>
          </div>
          <p>
            Trabalhos mais enxutos para demonstrar algoritmos, estruturas de dados e
            prototipagem de fluxo.
          </p>
        </div>
        <div className="experiments-list">
          {experiments.map((project) => (
            <ProjectCard key={project.name} project={project} variant="experiment" />
          ))}
        </div>
      </div>
    </section>
  );
}
