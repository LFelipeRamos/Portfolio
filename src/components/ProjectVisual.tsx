import { Icon } from './Icon';
import type { ProjectVisual as ProjectVisualKind } from '../types/project';

interface ProjectVisualProps {
  kind: ProjectVisualKind;
}

function WindowTop({ label }: { label: string }) {
  return (
    <div className="visual-window__top">
      <span className="visual-window__dots">
        <i />
        <i />
        <i />
      </span>
      <span>{label}</span>
    </div>
  );
}

function CatalogVisual() {
  return (
    <div className="project-visual project-visual--catalog">
      <WindowTop label="games2u / catalog" />
      <div className="catalog-visual__hero">
        <span>DELIVERY DE BOARD GAMES</span>
        <strong>
          Escolha seu
          <br />
          próximo jogo.
        </strong>
        <small>aluguel · endereço · devolução</small>
      </div>
      <div className="catalog-visual__grid">
        {['CATAN', 'DIXIT', 'UNO'].map((game, index) => (
          <div className="catalog-visual__game" key={game}>
            <span>0{index + 1}</span>
            <strong>{game}</strong>
            <small>
              {index === 0 ? 'estratégia' : index === 1 ? 'party game' : 'cartas'}
            </small>
          </div>
        ))}
      </div>
      <div className="visual-stamp">RENT / PLAY / RETURN</div>
    </div>
  );
}

function RelationsVisual() {
  return (
    <div className="project-visual project-visual--relations">
      <WindowTop label="portfolio / data model" />
      <div className="relations-visual__canvas">
        <span className="relation-line relation-line--one" />
        <span className="relation-line relation-line--two" />
        <span className="relation-line relation-line--three" />
        <div className="relation-node relation-node--recipe">
          <small>ENTITY</small>
          <strong>Receita</strong>
          <span>nome · descrição</span>
        </div>
        <div className="relation-node relation-node--student">
          <small>ENTITY</small>
          <strong>Aluno</strong>
          <span>perfil · acesso</span>
        </div>
        <div className="relation-node relation-node--skill">
          <small>JOIN</small>
          <strong>Habilidade</strong>
          <span>nível 0—10</span>
        </div>
        <div className="relation-node relation-node--comment">
          <small>DOCUMENT</small>
          <strong>Comentário</strong>
          <span>MongoDB</span>
        </div>
      </div>
      <div className="visual-footer-note">
        <Icon name="layers" size={14} /> PostgreSQL <span>+</span> MongoDB
      </div>
    </div>
  );
}

function ReservationVisual() {
  const schedule = [
    ['sala 02', '09:00', 'aula'],
    ['lab redes', '13:30', 'reserva'],
    ['sala EAD', '16:00', 'livre'],
  ];

  return (
    <div className="project-visual project-visual--reservation">
      <WindowTop label="sgrif / reservas" />
      <div className="reservation-visual__heading">
        <span>AGENDA · OUTUBRO</span>
        <strong>Salas & equipamentos</strong>
      </div>
      <div className="reservation-visual__table">
        <div className="reservation-visual__row reservation-visual__row--head">
          <span>espaço</span>
          <span>início</span>
          <span>status</span>
        </div>
        {schedule.map(([room, time, status]) => (
          <div className="reservation-visual__row" key={room}>
            <strong>{room}</strong>
            <span>{time}</span>
            <span className={`reservation-status reservation-status--${status}`}>
              {status}
            </span>
          </div>
        ))}
      </div>
      <div className="reservation-visual__legend">
        <span>
          <i /> PDO / MySQL
        </span>
        <span>
          <i /> CRUD
        </span>
      </div>
    </div>
  );
}

function TreeVisual() {
  return (
    <div className="project-visual project-visual--tree">
      <WindowTop label="abb / stdout" />
      <div className="tree-visual__terminal">
        <span className="terminal-muted">$ ./arvore</span>
        <strong>========== MENU ==========</strong>
        <span>1 — Inserir aluno</span>
        <span>2 — Buscar aluno</span>
        <span>3 — Listar alunos</span>
      </div>
      <div className="tree-visual__map">
        <span className="tree-branch tree-branch--left" />
        <span className="tree-branch tree-branch--right" />
        <b className="tree-node tree-node--root">Maria</b>
        <b className="tree-node tree-node--left">Ana</b>
        <b className="tree-node tree-node--right">Pedro</b>
      </div>
      <span className="tree-visual__caption">in-order / height / search</span>
    </div>
  );
}

function ApiVisual() {
  return (
    <div className="project-visual project-visual--api">
      <WindowTop label="people-api / requests" />
      <div className="api-visual__terminal">
        <span>
          <b className="api-method api-method--get">GET</b> /pessoas
        </span>
        <span className="api-indent">?nome=ana&amp;page=1</span>
        <span>
          <b className="api-method api-method--post">POST</b> /pessoas
        </span>
        <span className="api-indent">{`{ nome, idade, descrição }`}</span>
        <span className="api-ok">200 · paginated response</span>
      </div>
    </div>
  );
}

function ClassesVisual() {
  return (
    <div className="project-visual project-visual--classes">
      <WindowTop label="hospital / domain" />
      <div className="classes-visual__stack">
        <div className="class-card class-card--base">
          <small>BASE CLASS</small>
          <strong>Pessoa</strong>
          <span>nome · idade · CPF</span>
        </div>
        <div className="class-card class-card--child">
          <small>EXTENDS</small>
          <strong>Paciente</strong>
          <span>tipo sanguíneo · doença</span>
        </div>
        <div className="class-card class-card--child class-card--second">
          <small>EXTENDS</small>
          <strong>Médico</strong>
          <span>CRM · especialidade</span>
        </div>
      </div>
      <div className="classes-visual__footer">
        interface Listavel <span>·</span> exceptions
      </div>
    </div>
  );
}

export function ProjectVisual({ kind }: ProjectVisualProps) {
  switch (kind) {
    case 'catalog':
      return <CatalogVisual />;
    case 'relations':
      return <RelationsVisual />;
    case 'reservation':
      return <ReservationVisual />;
    case 'tree':
      return <TreeVisual />;
    case 'api':
      return <ApiVisual />;
    case 'classes':
      return <ClassesVisual />;
  }
}
