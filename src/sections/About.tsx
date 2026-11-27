import { Icon } from '../components/Icon';
import { SectionIntro } from '../components/SectionIntro';

const timeline = [
  {
    period: 'Atual',
    role: 'Estagiário em Desenvolvimento de Sistemas',
    place: 'DIPROSI / COGETI · UTFPR — Campus Cornélio Procópio',
    description:
      'Atuação no desenvolvimento e manutenção do Apoio, sistema institucional usado por diferentes setores da universidade. Trabalho diário com PHP, PostgreSQL e Docker, lidando com código existente, regras de negócio, investigação de problemas e evolução de funcionalidades.',
    icon: 'briefcase' as const,
  },
  {
    period: 'Em andamento',
    role: 'Tecnologia em Análise e Desenvolvimento de Sistemas',
    place: 'UTFPR — Campus Cornélio Procópio',
    description:
      'Graduação com foco em engenharia de software, estruturas de dados, bancos de dados e desenvolvimento web full-stack.',
    icon: 'graduation' as const,
  },
  {
    period: 'Concluído',
    role: 'Técnico em Informática',
    place: 'IFPR — Campus Jacarezinho',
    description:
      'Base prática em lógica, bancos relacionais e desenvolvimento web — origem de sistemas acadêmicos como o SGRIF.',
    icon: 'code' as const,
  },
];

export function About() {
  return (
    <section
      className="section-shell about-section"
      id="experiencia"
      aria-labelledby="about-title"
    >
      <SectionIntro
        index="02"
        eyebrow="trajetória"
        title="Experiência e formação"
        titleId="about-title"
      />
      <div className="about-grid">
        <div className="about-copy">
          <p>
            Sou graduando em ADS na UTFPR e atuo na Divisão de Projetos e Sistemas
            (DIPROSI/COGETI), mantendo e evoluindo software institucional em produção com
            PHP, PostgreSQL e Docker.
          </p>
          <p>
            Fora do estágio, gosto de transformar ideias técnicas em aplicações que
            qualquer pessoa consiga abrir e testar — de PWAs offline-first com suíte de
            testes até integrações com APIs e visualizações de algoritmos.
          </p>
          <p>
            Também venho explorando fluxos de trabalho assistidos por IA e infraestrutura
            local para testar, validar e entregar software com mais consistência.
          </p>
        </div>

        <div className="principles-list">
          {timeline.map((item) => (
            <article className="principle" key={item.role}>
              <span className="principle__icon">
                <Icon name={item.icon} size={18} />
              </span>
              <div>
                <p className="principle__meta">
                  <span>{item.period}</span> · {item.place}
                </p>
                <h3>{item.role}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
