import { Icon } from '../components/Icon';

export function Hero() {
  return (
    <section className="hero-band" id="top" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-portrait-wrap">
          <div className="hero-portrait-backdrop" aria-hidden="true" />
          <img
            className="hero-portrait"
            src="./avatar.jpg"
            alt="Foto de perfil de Luiz Felipe Ramos"
            width={460}
            height={460}
            loading="eager"
            decoding="sync"
          />
        </div>

        <div className="hero-copy">
          <h1 id="hero-title">Luiz Felipe Ramos</h1>
          <p className="hero-role">Desenvolvedor web e estagiário em Sistemas na UTFPR</p>
          <p className="hero-bio">
            Atuo na Divisão de Projetos e Sistemas (DIPROSI) da Coordenadoria de Gestão de
            Tecnologia da Informação (COGETI, UTFPR), mantendo o sistema institucional{' '}
            <strong>Apoio</strong> em PHP, PostgreSQL e Docker, além de construir
            aplicações web próprias publicadas.
          </p>

          <div className="hero-actions">
            <a className="btn btn--primary" href="#projetos">
              <span>Ver projetos</span>
              <Icon name="arrowDown" size={16} />
            </a>
            <a className="btn btn--ghost" href="./cv/">
              Currículo
            </a>

            <div className="hero-social" aria-label="Canais diretos">
              <a
                className="icon-pill"
                href="https://github.com/LFelipeRamos"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="github" size={17} />
                <span>GitHub</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
              <a
                className="icon-pill"
                href="https://www.linkedin.com/in/luizfelipefernanderamos/"
                target="_blank"
                rel="noreferrer"
              >
                <Icon name="linkedin" size={17} />
                <span>LinkedIn</span>
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
              <a className="icon-pill" href="#contato">
                <Icon name="mail" size={17} />
                <span>Contato</span>
              </a>
            </div>
          </div>

          <div className="hero-meta" aria-label="Resumo atual">
            <span>Cornélio Procópio, PR</span>
            <span aria-hidden="true">·</span>
            <span>ADS · UTFPR</span>
            <span aria-hidden="true">·</span>
            <span>Sistema Apoio em produção</span>
          </div>
        </div>
      </div>
    </section>
  );
}
