import { Icon, type IconName } from '../components/Icon';
import { SectionIntro } from '../components/SectionIntro';
import { stackGroups } from '../data/stack';

const groupIcons: Record<string, IconName> = {
  backend: 'server',
  dados: 'database',
  frontend: 'code',
  infra: 'terminal',
};

export function Stack() {
  return (
    <section className="section-block" id="stack" aria-labelledby="stack-title">
      <div className="container">
        <SectionIntro
          title="Stack ligada às entregas"
          description="Cada grupo aponta diretamente para os projetos e sistemas onde essas ferramentas estão em uso."
          titleId="stack-title"
        />

        <div className="stack-grid">
          {stackGroups.map((group) => (
            <article className="stack-card" key={group.id}>
              <div className="stack-card__head">
                <span className="stack-card__icon">
                  <Icon name={groupIcons[group.id] ?? 'layers'} size={18} />
                </span>
                <h3>{group.label}</h3>
              </div>

              <p className="stack-card__desc">{group.description}</p>

              <ul className="tag-list" aria-label={`Tecnologias em ${group.label}`}>
                {group.technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>

              <div className="stack-card__proof">
                <span className="stack-card__proof-label">Onde uso:</span>
                <div className="proof-links">
                  {group.proofLinks.map((link) => (
                    <a key={link.label} href={link.href}>
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
