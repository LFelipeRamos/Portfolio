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
        eyebrow="ferramentas em uso"
        title="Stack ligada às entregas"
        titleId="stack-title"
        description="Tecnologias principais que uso no dia a dia da UTFPR e nos projetos desta vitrine, sempre conectadas a algo concreto."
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
                    : group.index === '02'
                      ? 'layers'
                      : 'code'
                }
                size={18}
              />
            </div>
            <h3>{group.label}</h3>
            <p>{group.description}</p>
            <p className="stack-group__proof">
              <strong>Onde uso:</strong> {group.usedIn}
            </p>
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
