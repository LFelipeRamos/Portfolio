import { ProjectCard } from '../components/ProjectCard';
import { SectionIntro } from '../components/SectionIntro';
import { experiments, featuredProjects } from '../data/projects';

export function Projects() {
  return (
    <section className="sheet-section" id="projetos" aria-labelledby="projects-title">
      <SectionIntro
        title="Projetos em destaque"
        description="Quatro entregas principais cobrindo produto PWA offline-first, proxy serverless para API externa, backend híbrido em Docker e sistema institucional em PHP."
        sheetCode="FIG. 02 · FIG. 05"
        titleId="projects-title"
      />

      <div className="featured-plates">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.shortName} project={project} variant="featured" />
        ))}
      </div>

      <div className="secondary-block">
        <div className="secondary-block__head">
          <h3>Outros recortes: visualizações, algoritmos e protótipos</h3>
          <span className="sheet-code" aria-hidden="true">
            FIG. 06 · FIG. 08
          </span>
        </div>

        <div className="secondary-plates">
          {experiments.map((project) => (
            <ProjectCard key={project.shortName} project={project} variant="secondary" />
          ))}
        </div>
      </div>
    </section>
  );
}
