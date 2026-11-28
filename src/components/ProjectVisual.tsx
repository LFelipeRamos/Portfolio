import type { Project } from '../types/project';

interface ProjectVisualProps {
  project: Project;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.visual === 'image' && project.previewImage) {
    return (
      <div className="project-media project-media--image">
        <img
          src={project.previewImage}
          alt={project.previewAlt ?? `Interface do projeto ${project.name}`}
          width={1280}
          height={800}
          loading="eager"
          decoding="sync"
        />
      </div>
    );
  }

  if (project.visual === 'relations') {
    return (
      <div className="project-media project-media--diagram">
        <svg
          viewBox="0 0 520 325"
          role="img"
          aria-label="Arquitetura do Portfólio de Receitas: API Express com sessões conectando PostgreSQL relacional e MongoDB de comentários em Docker"
        >
          <rect x="14" y="14" width="492" height="297" rx="14" className="diag-frame" />
          <text x="30" y="42" className="diag-mono">
            Docker · Sessões + bcrypt
          </text>

          <rect
            x="28"
            y="106"
            width="166"
            height="114"
            rx="12"
            className="diag-node-accent"
          />
          <text x="44" y="140" className="diag-title-accent">
            API Express
          </text>
          <text x="44" y="168" className="diag-text">
            3 papéis
          </text>
          <text x="44" y="196" className="diag-mono">
            Node.js
          </text>

          <path d="M194 144 C224 144, 224 106, 250 106" className="diag-link-accent" />
          <circle cx="250" cy="106" r="4" className="diag-dot-accent" />

          <path d="M194 184 C224 184, 224 234, 250 234" className="diag-link" />
          <circle cx="250" cy="234" r="4" className="diag-dot" />

          <rect x="258" y="58" width="234" height="104" rx="12" className="diag-node" />
          <text x="274" y="90" className="diag-title">
            PostgreSQL
          </text>
          <text x="274" y="116" className="diag-text">
            receitas e alunos
          </text>
          <text x="274" y="142" className="diag-mono">
            Sequelize · N:N
          </text>

          <rect x="258" y="182" width="234" height="104" rx="12" className="diag-node" />
          <text x="274" y="214" className="diag-title">
            MongoDB
          </text>
          <text x="274" y="240" className="diag-text">
            comentários
          </text>
          <text x="274" y="266" className="diag-mono">
            documentos JSON
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="project-media project-media--diagram">
      <svg
        viewBox="0 0 520 325"
        role="img"
        aria-label="Esquema do sistema SGRIF: fluxo Controller, Model e DAO com PDO sobre MySQL gerenciando reservas de salas e equipamentos do IFPR"
      >
        <rect x="16" y="18" width="144" height="68" rx="11" className="diag-node" />
        <text x="30" y="47" className="diag-title">
          Controllers
        </text>
        <text x="30" y="72" className="diag-mono">
          rotas PHP
        </text>

        <path d="M160 52 H184" className="diag-link-accent" />
        <circle cx="184" cy="52" r="3.5" className="diag-dot-accent" />

        <rect
          x="188"
          y="18"
          width="144"
          height="68"
          rx="11"
          className="diag-node-accent"
        />
        <text x="202" y="47" className="diag-title-accent">
          DAOs + PDO
        </text>
        <text x="202" y="72" className="diag-mono">
          SQL seguro
        </text>

        <path d="M332 52 H356" className="diag-link" />
        <circle cx="356" cy="52" r="3.5" className="diag-dot" />

        <rect x="360" y="18" width="144" height="68" rx="11" className="diag-node" />
        <text x="374" y="47" className="diag-title">
          MySQL
        </text>
        <text x="374" y="72" className="diag-mono">
          salas e itens
        </text>

        <rect x="16" y="106" width="488" height="200" rx="12" className="diag-node" />
        <line x1="16" y1="148" x2="504" y2="148" className="diag-divider" />
        <text x="32" y="134" className="diag-mono">
          ESPAÇO
        </text>
        <text x="196" y="134" className="diag-mono">
          EQUIPAMENTOS
        </text>
        <text x="380" y="134" className="diag-mono">
          ESTADO
        </text>

        <line x1="16" y1="200" x2="504" y2="200" className="diag-divider" />
        <text x="32" y="181" className="diag-title">
          Lab 03
        </text>
        <text x="196" y="181" className="diag-text">
          Projetor + 24 PCs
        </text>
        <text x="380" y="181" className="diag-title-accent">
          Em uso
        </text>

        <line x1="16" y1="252" x2="504" y2="252" className="diag-divider" />
        <text x="32" y="233" className="diag-title">
          Auditório
        </text>
        <text x="196" y="233" className="diag-text">
          Som + 2 mics
        </text>
        <text x="380" y="233" className="diag-text">
          Livre
        </text>

        <text x="32" y="285" className="diag-title">
          Sala EAD
        </text>
        <text x="196" y="285" className="diag-text">
          Vídeo + lousa
        </text>
        <text x="380" y="285" className="diag-mono">
          Ocorrência
        </text>
      </svg>
    </div>
  );
}
