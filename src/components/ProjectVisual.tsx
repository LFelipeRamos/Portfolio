import { Icon } from './Icon';
import type { Project } from '../types/project';

interface ProjectVisualProps {
  project: Project;
}

function WindowTop({ label }: { label: string }) {
  return (
    <div className="visual-window__top">
      <span className="visual-window__dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{label}</span>
    </div>
  );
}

function ImageVisual({ project }: { project: Project }) {
  return (
    <div className="project-visual project-visual--image">
      <WindowTop label={project.previewUrlLabel ?? project.shortName} />
      <img
        className="project-visual__img"
        src={project.previewImage}
        alt={project.previewAlt ?? `Captura da interface do projeto ${project.name}`}
        width={1280}
        height={800}
        loading="lazy"
      />
    </div>
  );
}

function RelationsVisual() {
  return (
    <div className="project-visual project-visual--relations" aria-hidden="true">
      <WindowTop label="receitas / modelo de dados" />
      <div className="relations-visual__canvas">
        <span className="relation-line relation-line--one" />
        <span className="relation-line relation-line--two" />
        <span className="relation-line relation-line--three" />
        <div className="relation-node relation-node--recipe">
          <small>POSTGRESQL</small>
          <strong>Receita</strong>
          <span>título · categoria</span>
        </div>
        <div className="relation-node relation-node--student">
          <small>AUTH / BCRYPT</small>
          <strong>Aluno</strong>
          <span>sessão · papéis</span>
        </div>
        <div className="relation-node relation-node--skill">
          <small>RELAÇÃO N:N</small>
          <strong>Habilidade</strong>
          <span>nível 0—10</span>
        </div>
        <div className="relation-node relation-node--comment">
          <small>MONGODB</small>
          <strong>Comentário</strong>
          <span>documentos</span>
        </div>
      </div>
      <div className="visual-footer-note">
        <Icon name="layers" size={14} /> PostgreSQL <span>+</span> MongoDB · Docker
      </div>
    </div>
  );
}

function ReservationVisual() {
  const schedule = [
    ['Sala 02', '09:00', 'aula'],
    ['Lab Redes', '13:30', 'reserva'],
    ['Sala EAD', '16:00', 'livre'],
  ];

  return (
    <div className="project-visual project-visual--reservation" aria-hidden="true">
      <WindowTop label="sgrif / reservas.php" />
      <div className="reservation-visual__heading">
        <span>IFPR · JACAREZINHO</span>
        <strong>Salas &amp; equipamentos</strong>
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
          <i /> PHP + PDO
        </span>
        <span>
          <i /> Controllers &amp; DAOs
        </span>
      </div>
    </div>
  );
}

function GraphVisual() {
  return (
    <div className="project-visual project-visual--graph" aria-hidden="true">
      <WindowTop label="grafosus / busca.c" />
      <div className="graph-visual__body">
        <div className="graph-visual__terminal">
          <span className="terminal-muted">$ ./encaminhamento</span>
          <strong>Rede SUS · Adjacência</strong>
          <span>UBS Centro → UPA (4 km)</span>
          <span>UPA → Hospital Reg. (12 km)</span>
          <span className="api-ok">DFS / BFS · caminho encontrado</span>
        </div>
        <div className="graph-visual__nodes">
          <span className="graph-node graph-node--a">UBS</span>
          <span className="graph-node graph-node--b">UPA</span>
          <span className="graph-node graph-node--c">Hosp</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.visual === 'image' && project.previewImage) {
    return <ImageVisual project={project} />;
  }

  switch (project.visual) {
    case 'relations':
      return <RelationsVisual />;
    case 'reservation':
      return <ReservationVisual />;
    case 'graph':
      return <GraphVisual />;
    default:
      return <RelationsVisual />;
  }
}
