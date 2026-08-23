import { Icon } from '../components/Icon';
import { SectionIntro } from '../components/SectionIntro';

const principles = [
  {
    number: '01',
    title: 'Domínio antes da tela',
    description:
      'Requisitos, histórias e casos de uso aparecem quando o problema pede mais do que uma interface bonita.',
    icon: 'layers' as const,
  },
  {
    number: '02',
    title: 'Dados como estrutura',
    description:
      'Relações, permissões, filtros e consultas são parte do produto — não um detalhe escondido atrás da UI.',
    icon: 'code' as const,
  },
  {
    number: '03',
    title: 'Fundamentos visíveis',
    description:
      'Árvores, classes, interfaces e recursão também fazem parte do repertório que sustenta soluções maiores.',
    icon: 'tree' as const,
  },
];

export function About() {
  return (
    <section
      className="section-shell about-section"
      id="sobre"
      aria-labelledby="about-title"
    >
      <SectionIntro
        index="02"
        eyebrow="o fio condutor"
        title="O código público conta uma história"
      />
      <div className="about-grid">
        <div className="about-copy">
          <h2 id="about-title">Entre produto, dados e fundamentos.</h2>
          <p>
            Meu trabalho público transita entre sistemas web que representam processos
            reais e exercícios que tornam os fundamentos explícitos. Há uma jornada de
            aluguel pensada com requisitos e UML, uma aplicação full-stack que conecta
            permissões e dois bancos, um sistema de reservas em PHP e uma árvore binária
            escrita em C++.
          </p>
          <p>
            O ponto em comum é a tentativa de deixar o problema legível: entender as
            entidades, explicitar os fluxos e escolher uma implementação que possa evoluir
            sem esconder sua lógica.
          </p>
        </div>
        <div className="principles-list">
          {principles.map((principle) => (
            <article className="principle" key={principle.number}>
              <span className="principle__number">{principle.number}</span>
              <span className="principle__icon">
                <Icon name={principle.icon} size={18} />
              </span>
              <div>
                <h3>{principle.title}</h3>
                <p>{principle.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
