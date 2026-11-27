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
    <section className="sheet-section" id="stack" aria-labelledby="stack-title">
      <SectionIntro
        title="Stack ligada às entregas"
        description="Em vez de barras de porcentagem, cada grupo aponta diretamente para as figuras e sistemas onde essas tecnologias estão em uso."
        sheetCode="REFERÊNCIA CRUZADA"
        titleId="stack-title"
      />

      <div className="stack-matrix">
        {stackGroups.map((group) => (
          <article className="stack-cell" key={group.id}>
            <div className="stack-cell__head">
              <span className="stack-cell__icon">
                <Icon name={groupIcons[group.id] ?? 'layers'} size={18} />
              </span>
              <h3>{group.label}</h3>
            </div>

            <p className="stack-cell__desc">{group.description}</p>

            <ul className="plate-tags" aria-label={`Tecnologias em ${group.label}`}>
              {group.technologies.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <div className="stack-cell__proof">
              <span className="stack-cell__proof-label">Onde uso:</span>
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
    </section>
  );
}
