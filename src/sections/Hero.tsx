import { useState } from 'react';
import { Icon } from '../components/Icon';

interface LayerSpec {
  numeral: '10' | '20' | '30' | '40';
  title: string;
  shortTitle: string;
  domain: string;
  stack: string;
  summary: string;
  targetHref: string;
  targetLabel: string;
}

const layers: LayerSpec[] = [
  {
    numeral: '10',
    title: 'Sistema Apoio (UTFPR)',
    shortTitle: 'Sistema Apoio',
    domain: 'Produção institucional · DIPROSI/COGETI',
    stack: 'PHP · PostgreSQL · Docker',
    summary:
      'Desenvolvimento e manutenção diária de sistema usado por múltiplos setores da UTFPR, lidando com código existente e regras de negócio.',
    targetHref: '#experiencia',
    targetLabel: 'Ver atuação na UTFPR',
  },
  {
    numeral: '20',
    title: 'Dice & Dragons (PWA)',
    shortTitle: 'Dice & Dragons',
    domain: 'Produto próprio publicado · 2026',
    stack: 'React 19 · TS · IndexedDB · Playwright',
    summary:
      'Aplicação offline-first para fichas e regras de D&D 5e com catálogo em chunks versionados e suíte Vitest + Playwright.',
    targetHref: '#fig-dice-dragons',
    targetLabel: 'Ir para FIG. 02',
  },
  {
    numeral: '30',
    title: 'MolTox (Proxy Serverless)',
    shortTitle: 'MolTox',
    domain: 'Full-stack & REST API · UTFPR',
    stack: 'React · Serverless (api/) · REST',
    summary:
      'Busca de compostos farmacêuticos via funções serverless atuando como proxy seguro para proteger chave privada e resolver CORS.',
    targetHref: '#fig-moltox',
    targetLabel: 'Ir para FIG. 03',
  },
  {
    numeral: '40',
    title: 'Dados, Domínio & Algoritmos',
    shortTitle: 'Receitas · SGRIF · C',
    domain: 'Backend híbrido, PDO e grafos',
    stack: 'PostgreSQL · MongoDB · PHP/PDO · C',
    summary:
      'Modelagem relacional + documentos em Docker (Receitas), reservas de salas com PDO (SGRIF), visualização de DP (Fibonacci) e grafos em C (GrafoSUS).',
    targetHref: '#fig-receitas',
    targetLabel: 'Ir para FIG. 04',
  },
];

export function Hero() {
  const [selectedNumeral, setSelectedNumeral] = useState<LayerSpec['numeral']>('10');
  const [exploded, setExploded] = useState(true);

  const activeLayer =
    layers.find((layer) => layer.numeral === selectedNumeral) ?? layers[0];

  const layerYs = exploded ? [32, 122, 212, 302] : [68, 126, 184, 242];
  const leaderTargets = [
    { x: 512, y: 46 },
    { x: 512, y: 136 },
    { x: 512, y: 250 },
    { x: 512, y: 344 },
  ];

  return (
    <section className="hero-sheet" id="top" aria-labelledby="hero-title">
      <aside className="witness-rail" aria-label="Ficha de registro técnico">
        <dl className="witness-list">
          <div>
            <dt>Autor</dt>
            <dd>Luiz Felipe Ramos</dd>
          </div>
          <div>
            <dt>Atuação</dt>
            <dd>Estagiário em Sistemas</dd>
          </div>
          <div>
            <dt>Divisão</dt>
            <dd>DIPROSI / COGETI · UTFPR</dd>
          </div>
          <div>
            <dt>Produção</dt>
            <dd>Sistema Apoio</dd>
          </div>
          <div>
            <dt>Local</dt>
            <dd>Cornélio Procópio, PR</dd>
          </div>
        </dl>

        <div className="witness-seal" aria-hidden="true">
          <svg viewBox="0 0 112 112" width="96" height="96">
            <circle cx="56" cy="56" r="50" className="seal-ring-outer" />
            <circle cx="56" cy="56" r="42" className="seal-ring-inner" />
            <text x="56" y="45" textAnchor="middle" className="seal-text-small">
              UTFPR · ADS
            </text>
            <text x="56" y="61" textAnchor="middle" className="seal-text-main">
              EM PRODUÇÃO
            </text>
            <text x="56" y="76" textAnchor="middle" className="seal-text-small">
              DIPROSI · PR
            </text>
          </svg>
        </div>
      </aside>

      <div className="hero-claim">
        <div className="hero-claim__main">
          <h1 id="hero-title">
            Luiz Felipe <span className="accent-ink">Ramos</span>
          </h1>

          <p className="hero-claim__lede">
            Desenvolvedor web e estagiário em Sistemas na Divisão de Projetos e Sistemas
            (DIPROSI) da Coordenadoria de Gestão de Tecnologia da Informação (COGETI,
            UTFPR), mantendo o sistema institucional <strong>Apoio</strong> em PHP,
            PostgreSQL e Docker e entregando aplicações web próprias.
          </p>

          <div className="hero-claim__actions">
            <a className="plate-btn plate-btn--primary" href="#projetos">
              <span>Inspecionar figuras</span>
              <Icon name="arrowDown" size={16} />
            </a>
            <a className="plate-btn plate-btn--secondary" href="#contato">
              <Icon name="mail" size={16} />
              <span>Contato direto</span>
            </a>
          </div>
        </div>

        <div className="hero-claim__ledger" aria-label="Resumo objetivo de entregas">
          <div>
            <span className="ledger-numeral">10</span>
            <p>
              <strong>Produção na UTFPR:</strong> manutenção e evolução do sistema Apoio
              com PHP, PostgreSQL e Docker.
            </p>
          </div>
          <div>
            <span className="ledger-numeral">20</span>
            <p>
              <strong>Apps no ar:</strong> PWA offline-first com testes E2E, proxy
              serverless e visualização de algoritmos.
            </p>
          </div>
        </div>
      </div>

      <div className="hero-plate" aria-label="Diagrama interativo de camadas de atuação">
        <div className="hero-plate__bar">
          <span className="hero-plate__fig">FIG. 01 · CAMADAS DE ATUAÇÃO</span>
          <button
            type="button"
            className="assembly-toggle"
            aria-pressed={exploded}
            onClick={() => setExploded((prev) => !prev)}
          >
            {exploded ? 'Vista explodida' : 'Vista montada'}
          </button>
        </div>

        <div className={`exploded-stage ${exploded ? 'is-exploded' : 'is-assembled'}`}>
          <svg
            viewBox="0 0 560 384"
            role="img"
            aria-label="Vista explodida de quatro camadas de engenharia: 10 Sistema Apoio UTFPR, 20 Dice & Dragons PWA, 30 MolTox Proxy Serverless, 40 Dados, Domínio e Algoritmos"
          >
            <defs>
              <pattern
                id="hatch-hero"
                width="8"
                height="8"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <rect width="8" height="8" fill="var(--paper-raised)" />
                <line x1="0" y1="0" x2="0" y2="8" className="svg-hatch-line" />
              </pattern>
            </defs>

            <line x1="210" y1="14" x2="210" y2="372" className="svg-axis" />

            {layers.map((layer, index) => {
              const isSelected = layer.numeral === selectedNumeral;
              const y = layerYs[index];
              const leaderEnd = leaderTargets[index];
              const rightEdge = 398;
              const midY = y + 31;

              return (
                <g
                  key={layer.numeral}
                  className={`svg-layer ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => setSelectedNumeral(layer.numeral)}
                >
                  <path
                    d={`M ${rightEdge} ${midY} C ${rightEdge + 40} ${midY}, ${leaderEnd.x - 46} ${leaderEnd.y}, ${leaderEnd.x - 18} ${leaderEnd.y}`}
                    className={isSelected ? 'svg-leader-carmine' : 'svg-leader'}
                  />
                  <rect
                    x="22"
                    y={y}
                    width="376"
                    height="62"
                    style={isSelected ? { fill: 'url(#hatch-hero)' } : undefined}
                    className={isSelected ? 'svg-box-accent' : 'svg-box'}
                  />
                  <text
                    x="38"
                    y={y + 27}
                    className={isSelected ? 'svg-title-carmine' : 'svg-title'}
                  >
                    {layer.numeral} · {layer.shortTitle}
                  </text>
                  <text x="38" y={y + 49} className="svg-mono-muted">
                    {layer.stack}
                  </text>

                  <circle
                    cx={leaderEnd.x}
                    cy={leaderEnd.y}
                    r="16"
                    className={isSelected ? 'svg-callout-active' : 'svg-callout'}
                  />
                  <text
                    x={leaderEnd.x}
                    y={leaderEnd.y + 4.5}
                    textAnchor="middle"
                    className={
                      isSelected ? 'svg-callout-text-active' : 'svg-callout-text'
                    }
                  >
                    {layer.numeral}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <div
          className="numeral-tabs"
          role="tablist"
          aria-label="Selecionar camada na FIG. 01"
        >
          {layers.map((layer) => {
            const isSelected = layer.numeral === selectedNumeral;
            return (
              <button
                key={layer.numeral}
                type="button"
                role="tab"
                id={`fig01-tab-${layer.numeral}`}
                aria-controls="fig01-panel"
                aria-selected={isSelected}
                className={`numeral-tab ${isSelected ? 'is-selected' : ''}`}
                onClick={() => setSelectedNumeral(layer.numeral)}
              >
                <span className="numeral-tab__code">{layer.numeral}</span>
                <span>{layer.shortTitle}</span>
              </button>
            );
          })}
        </div>

        <div
          id="fig01-panel"
          role="tabpanel"
          aria-labelledby={`fig01-tab-${selectedNumeral}`}
          className="inspection-readout"
          aria-live="polite"
        >
          <div className="inspection-readout__head">
            <strong>
              {activeLayer.numeral} · {activeLayer.title}
            </strong>
            <span>{activeLayer.domain}</span>
          </div>
          <p>{activeLayer.summary}</p>
          <a className="inspection-readout__link" href={activeLayer.targetHref}>
            <span>{activeLayer.targetLabel}</span>
            <Icon name="arrowDown" size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
