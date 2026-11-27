import type { Project } from '../types/project';

interface ProjectVisualProps {
  project: Project;
}

export function ProjectVisual({ project }: ProjectVisualProps) {
  if (project.visual === 'image' && project.previewImage) {
    return (
      <div className="plate-media plate-media--image">
        <div className="plate-media__bar">
          <span className="plate-media__fig">{project.figure}</span>
          <span className="plate-media__source">
            {project.previewUrlLabel ?? project.shortName}
          </span>
        </div>
        <div className="plate-media__frame">
          <img
            src={project.previewImage}
            alt={project.previewAlt ?? `Interface do projeto ${project.name}`}
            width={1280}
            height={800}
            loading="eager"
            decoding="sync"
          />
        </div>
      </div>
    );
  }

  if (project.visual === 'relations') {
    return (
      <div className="plate-media plate-media--diagram">
        <div className="plate-media__bar">
          <span className="plate-media__fig">{project.figure}</span>
          <span className="plate-media__source">arquitetura híbrida · docker</span>
        </div>
        <div className="plate-media__svg-wrap">
          <svg
            viewBox="0 0 640 360"
            role="img"
            aria-label="Diagrama arquitetural do Portfólio de Receitas: API Express com sessões conectando PostgreSQL relacional e MongoDB de comentários em Docker"
          >
            <defs>
              <pattern
                id="hatch-receitas"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="8" height="8" fill="var(--paper-raised)" />
                <line x1="0" y1="0" x2="0" y2="8" className="svg-hatch-line" />
              </pattern>
            </defs>

            <rect
              x="16"
              y="14"
              width="608"
              height="332"
              fill="none"
              className="svg-frame-dashed"
            />
            <text x="32" y="40" className="svg-mono-muted">
              DOCKER COMPOSE · SESSÕES + BCRYPT
            </text>

            {/* Express API */}
            <rect
              x="32"
              y="122"
              width="206"
              height="116"
              style={{ fill: 'url(#hatch-receitas)' }}
              className="svg-box-accent"
            />
            <text x="48" y="154" className="svg-title-carmine">
              10 · API Express
            </text>
            <text x="48" y="182" className="svg-label">
              Controle de acesso
            </text>
            <text x="48" y="208" className="svg-mono-muted">
              3 papéis · bcrypt
            </text>

            {/* Curved leaders */}
            <path
              d="M238 156 C276 156, 276 112, 314 112"
              className="svg-leader-carmine"
            />
            <circle cx="314" cy="112" r="4" className="svg-dot-carmine" />
            <path d="M238 206 C276 206, 276 258, 314 258" className="svg-leader" />
            <circle cx="314" cy="258" r="4" className="svg-dot" />

            {/* PostgreSQL */}
            <rect x="322" y="60" width="286" height="118" className="svg-box-paper" />
            <text x="340" y="92" className="svg-title">
              20 · PostgreSQL (Sequelize)
            </text>
            <line x1="340" y1="104" x2="590" y2="104" className="svg-rule-fine" />
            <text x="340" y="130" className="svg-label">
              receitas · alunos · categorias
            </text>
            <text x="340" y="156" className="svg-mono-muted">
              vínculos N:N · habilidades
            </text>

            {/* MongoDB */}
            <rect
              x="322"
              y="204"
              width="286"
              height="114"
              style={{ fill: 'url(#hatch-receitas)' }}
              className="svg-box"
            />
            <text x="340" y="236" className="svg-title">
              30 · MongoDB (Documentos)
            </text>
            <line x1="340" y1="248" x2="590" y2="248" className="svg-rule-fine" />
            <text x="340" y="274" className="svg-label">
              comentários por receita
            </text>
            <text x="340" y="298" className="svg-mono-muted">
              schema flexível · fora do SQL
            </text>
          </svg>
        </div>
      </div>
    );
  }

  if (project.visual === 'reservation') {
    return (
      <div className="plate-media plate-media--diagram">
        <div className="plate-media__bar">
          <span className="plate-media__fig">{project.figure}</span>
          <span className="plate-media__source">fluxo mvc · dao + pdo</span>
        </div>
        <div className="plate-media__svg-wrap">
          <svg
            viewBox="0 0 640 360"
            role="img"
            aria-label="Esquema do sistema SGRIF: fluxo Controller, Model e DAO com PDO sobre MySQL gerenciando reservas de salas e equipamentos do IFPR"
          >
            <defs>
              <pattern
                id="hatch-sgrif"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="8" height="8" fill="var(--paper-raised)" />
                <line x1="0" y1="0" x2="0" y2="8" className="svg-hatch-line" />
              </pattern>
            </defs>

            {/* Pipeline top */}
            <rect x="20" y="24" width="180" height="74" className="svg-box-paper" />
            <text x="36" y="54" className="svg-title">
              10 · Controllers
            </text>
            <text x="36" y="80" className="svg-mono-muted">
              rotas &amp; validação
            </text>

            <path d="M200 61 H226" className="svg-leader-carmine" />
            <circle cx="226" cy="61" r="3.5" className="svg-dot-carmine" />

            <rect
              x="230"
              y="24"
              width="180"
              height="74"
              style={{ fill: 'url(#hatch-sgrif)' }}
              className="svg-box-accent"
            />
            <text x="246" y="54" className="svg-title-carmine">
              20 · DAOs + PDO
            </text>
            <text x="246" y="80" className="svg-mono-muted">
              SQL parametrizado
            </text>

            <path d="M410 61 H436" className="svg-leader" />
            <circle cx="436" cy="61" r="3.5" className="svg-dot" />

            <rect x="440" y="24" width="180" height="74" className="svg-box-paper" />
            <text x="456" y="54" className="svg-title">
              30 · MySQL
            </text>
            <text x="456" y="80" className="svg-mono-muted">
              salas · patrimônio
            </text>

            {/* Ledger table */}
            <rect x="20" y="126" width="600" height="212" className="svg-box-paper" />
            <line x1="20" y1="168" x2="620" y2="168" className="svg-rule-strong" />
            <text x="38" y="152" className="svg-mono-muted">
              ESPAÇO
            </text>
            <text x="214" y="152" className="svg-mono-muted">
              EQUIPAMENTOS
            </text>
            <text x="462" y="152" className="svg-mono-muted">
              ESTADO
            </text>

            {/* Row 1 */}
            <line x1="20" y1="224" x2="620" y2="224" className="svg-rule-fine" />
            <text x="38" y="202" className="svg-title">
              Lab 03 · Info
            </text>
            <text x="214" y="202" className="svg-label">
              Projetor + 24 estações
            </text>
            <text x="462" y="202" className="svg-title-carmine">
              EM USO · 19:00
            </text>

            {/* Row 2 */}
            <line x1="20" y1="280" x2="620" y2="280" className="svg-rule-fine" />
            <text x="38" y="258" className="svg-title">
              Auditório IFPR
            </text>
            <text x="214" y="258" className="svg-label">
              Mesa de som + 2 mics
            </text>
            <text x="462" y="258" className="svg-label">
              DISPONÍVEL
            </text>

            {/* Row 3 */}
            <text x="38" y="314" className="svg-title">
              Sala EAD 02
            </text>
            <text x="214" y="314" className="svg-label">
              Kit vídeo + lousa
            </text>
            <text x="462" y="314" className="svg-mono-muted">
              OCORRÊNCIA
            </text>
          </svg>
        </div>
      </div>
    );
  }

  return (
    <div className="plate-media plate-media--diagram">
      <div className="plate-media__bar">
        <span className="plate-media__fig">{project.figure}</span>
        <span className="plate-media__source">busca.c · grafo ponderado</span>
      </div>
      <div className="plate-media__svg-wrap">
        <svg
          viewBox="0 0 540 310"
          role="img"
          aria-label="Grafo direcionado ponderado do GrafoSUS em C ilustrando encaminhamento entre UBS 01, UPA Norte, Lab Central e Hospital Regional com DFS e BFS"
        >
          <defs>
            <pattern
              id="hatch-grafo"
              width="8"
              height="8"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(45)"
            >
              <rect width="8" height="8" fill="var(--paper-raised)" />
              <line x1="0" y1="0" x2="0" y2="8" className="svg-hatch-line" />
            </pattern>
            <marker
              id="arrow-ink"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 1 1 L 9 5 L 1 9 z" className="svg-marker-ink" />
            </marker>
            <marker
              id="arrow-carmine"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 1 1 L 9 5 L 1 9 z" className="svg-marker-carmine" />
            </marker>
          </defs>

          {/* Lower alternate edge routed cleanly below node C */}
          <path
            d="M90 176 Q268 308 446 218"
            className="svg-edge"
            markerEnd="url(#arrow-ink)"
          />
          <text x="208" y="284" className="svg-mono-muted">
            9 km · rota alternativa
          </text>

          <path d="M150 156 L206 184" className="svg-edge" markerEnd="url(#arrow-ink)" />
          <text x="148" y="198" className="svg-mono-muted">
            5 km
          </text>

          {/* Highlighted BFS/DFS route */}
          <path
            d="M150 120 C184 74, 212 64, 244 74"
            className="svg-edge-carmine"
            markerEnd="url(#arrow-carmine)"
          />
          <text x="150" y="54" className="svg-mono-carmine">
            4 km · BFS
          </text>

          <path
            d="M388 86 C424 100, 444 114, 456 142"
            className="svg-edge-carmine"
            markerEnd="url(#arrow-carmine)"
          />
          <text x="424" y="92" className="svg-mono-carmine">
            3 km
          </text>

          {/* Nodes */}
          <rect
            x="16"
            y="108"
            width="134"
            height="68"
            style={{ fill: 'url(#hatch-grafo)' }}
            className="svg-box-accent"
          />
          <text x="30" y="136" className="svg-title-carmine">
            A · UBS 01
          </text>
          <text x="30" y="160" className="svg-mono-muted">
            origem
          </text>

          <rect x="248" y="48" width="140" height="68" className="svg-box-accent" />
          <text x="262" y="76" className="svg-title-carmine">
            B · UPA Norte
          </text>
          <text x="262" y="100" className="svg-mono-muted">
            triagem
          </text>

          <rect x="210" y="162" width="148" height="64" className="svg-box-paper" />
          <text x="224" y="190" className="svg-title">
            C · Lab Central
          </text>
          <text x="224" y="212" className="svg-mono-muted">
            exames
          </text>

          <rect
            x="384"
            y="148"
            width="140"
            height="68"
            style={{ fill: 'url(#hatch-grafo)' }}
            className="svg-box-accent"
          />
          <text x="398" y="176" className="svg-title-carmine">
            D · Hosp. Reg.
          </text>
          <text x="398" y="200" className="svg-mono-muted">
            destino
          </text>
        </svg>
      </div>
    </div>
  );
}
