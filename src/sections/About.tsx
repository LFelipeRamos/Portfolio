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
    <section className="sheet-section" id="experiencia" aria-labelledby="about-title">
      <SectionIntro
        title="Experiência e formação"
        description="Da manutenção diária de software institucional em produção na UTFPR à construção independente de aplicações publicadas."
        sheetCode="ESPECIFICAÇÃO · HISTÓRICO"
        titleId="about-title"
      />

      <div className="trajectory-grid">
        <aside className="production-dossier" aria-label="Atuação em produção na UTFPR">
          <div className="production-dossier__bar">
            <span>SISTEMA EM PRODUÇÃO · UTFPR</span>
            <span className="production-dossier__state">ATIVO</span>
          </div>

          <h3>Sistema Apoio (DIPROSI / COGETI)</h3>
          <p>
            Na Divisão de Projetos e Sistemas (DIPROSI), ligada à Coordenadoria de Gestão
            de Tecnologia da Informação (COGETI), trabalho diretamente na evolução do{' '}
            <strong>Apoio</strong>, software interno que atende demandas reais de vários
            setores do campus.
          </p>

          <dl className="dossier-specs">
            <div>
              <dt>Stack diária</dt>
              <dd>PHP · PostgreSQL · Docker</dd>
            </div>
            <div>
              <dt>Escopo real</dt>
              <dd>
                Manutenção de código legado, regras de negócio, investigação de bugs e
                evolução de módulos.
              </dd>
            </div>
            <div>
              <dt>Complemento</dt>
              <dd>
                Fora do estágio, transformo problemas técnicos em apps testáveis: PWAs
                offline-first, APIs e visualização de algoritmos.
              </dd>
            </div>
          </dl>
        </aside>

        <div className="timeline-ledger">
          {timeline.map((item) => (
            <article className="timeline-row" key={item.role}>
              <div className="timeline-row__marker">
                <span className="timeline-row__icon">
                  <Icon name={item.icon} size={17} />
                </span>
                <span className="timeline-row__period">{item.period}</span>
              </div>

              <div className="timeline-row__content">
                <h3>{item.role}</h3>
                <p className="timeline-row__place">{item.place}</p>
                <p className="timeline-row__desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
