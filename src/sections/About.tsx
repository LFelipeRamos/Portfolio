import { Icon } from '../components/Icon';
import { SectionIntro } from '../components/SectionIntro';

const timeline = [
  {
    period: 'Atual',
    role: 'Estagiário em Desenvolvimento de Sistemas',
    place: 'DIPROSI / COGETI · UTFPR Cornélio Procópio',
    description:
      'Desenvolvimento e manutenção do Apoio, sistema institucional usado por diferentes setores da universidade. Rotina diária com PHP, PostgreSQL e Docker lidando com código existente, regras de negócio, depuração e evolução contínua.',
    icon: 'briefcase' as const,
  },
  {
    period: 'Em andamento',
    role: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
    place: 'UTFPR · Campus Cornélio Procópio',
    description:
      'Graduação focada em engenharia de software, estruturas de dados, bancos de dados relacionais e não relacionais e desenvolvimento web full-stack.',
    icon: 'graduation' as const,
  },
  {
    period: 'Concluído',
    role: 'Técnico em Informática',
    place: 'IFPR · Campus Jacarezinho',
    description:
      'Base prática em lógica, modelagem relacional e desenvolvimento web, origem de sistemas de domínio como o SGRIF.',
    icon: 'code' as const,
  },
];

export function About() {
  return (
    <section
      className="section-block section-block--tinted"
      id="experiencia"
      aria-labelledby="about-title"
    >
      <div className="container">
        <SectionIntro
          title="Experiência e formação"
          description="Manutenção diária de software institucional em produção na UTFPR combinada à criação de aplicações web próprias."
          titleId="about-title"
        />

        <div className="about-layout">
          <aside className="production-card" aria-label="Atuação em produção na UTFPR">
            <div className="production-card__head">
              <h3>Sistema Apoio (DIPROSI / COGETI)</h3>
              <span className="production-card__status">
                <span className="status-dot" aria-hidden="true" />
                <span>Em produção</span>
              </span>
            </div>
            <p>
              Na Divisão de Projetos e Sistemas (DIPROSI), ligada à Coordenadoria de
              Gestão de Tecnologia da Informação (COGETI), trabalho diretamente na
              evolução do <strong>Apoio</strong>, software interno usado por diferentes
              setores do campus.
            </p>
            <dl className="production-specs">
              <div>
                <dt>Stack diária</dt>
                <dd>PHP · PostgreSQL · Docker</dd>
              </div>
              <div>
                <dt>Atuação real</dt>
                <dd>
                  Manutenção de código legado, regras de negócio, investigação de bugs e
                  evolução de módulos.
                </dd>
              </div>
              <div>
                <dt>Fora do estágio</dt>
                <dd>
                  Transformo ideias técnicas em apps testáveis: PWAs offline-first, APIs e
                  visualização de algoritmos.
                </dd>
              </div>
            </dl>
          </aside>

          <div className="timeline-list">
            {timeline.map((item) => (
              <article className="timeline-item" key={item.role}>
                <div className="timeline-item__icon">
                  <Icon name={item.icon} size={18} />
                </div>
                <div className="timeline-item__body">
                  <div className="timeline-item__head">
                    <h3>{item.role}</h3>
                    <span className="timeline-item__period">{item.period}</span>
                  </div>
                  <p className="timeline-item__place">{item.place}</p>
                  <p className="timeline-item__desc">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
