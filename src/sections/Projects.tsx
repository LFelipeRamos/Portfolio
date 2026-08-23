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
        eyebrow="seleção pública"
        title="Projetos que mostram como eu penso"
        titleId="projects-title"
        description="Quatro recortes diferentes do mesmo impulso: entender o domínio, organizar a complexidade e construir algo que possa ser usado ou estudado."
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
            <h3>Experimentos que completam o mapa</h3>
          </div>
          <p>
            Exercícios menores, mas úteis para enxergar APIs, orientação a objetos e
            decisões de modelagem.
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
