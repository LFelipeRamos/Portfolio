import { Icon } from '../components/Icon';
import { SectionIntro } from '../components/SectionIntro';
import { stackGroups } from '../data/stack';

export function Stack() {
  return (
    <section
      className="section-shell stack-section"
      id="stack"
      aria-labelledby="stack-title"
    >
      <SectionIntro
        index="03"
        eyebrow="ferramentas em contexto"
        title="Uma stack que acompanha o problema"
        titleId="stack-title"
        description="Tecnologias agrupadas pelo papel que cumprem nos repositórios públicos — sem porcentagens de conhecimento ou uma parede de logos."
      />
      <div className="stack-grid">
        {stackGroups.map((group) => (
          <article className="stack-group" key={group.label}>
            <div className="stack-group__topline">
              <span>{group.index}</span>
              <Icon
                name={
                  group.index === '04'
                    ? 'terminal'
                    : group.index === '03'
                      ? 'layers'
                      : 'code'
                }
                size={18}
              />
            </div>
            <h3>{group.label}</h3>
            <p>{group.description}</p>
            <ul className="stack-list">
              {group.technologies.map((technology) => (
                <li key={technology}>{technology}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
