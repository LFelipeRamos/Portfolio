import { Icon } from '../components/Icon';

export function Hero() {
  return (
    <section className="hero section-shell" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow eyebrow--signal">
          <span className="status-dot" />
          Estagiário em Sistemas · UTFPR Cornélio Procópio
        </p>
        <h1 id="hero-title">
          Luiz Felipe Ramos
          <span>Desenvolvimento web, APIs e sistemas.</span>
        </h1>
        <p className="hero__lede">
          Graduando em Análise e Desenvolvimento de Sistemas na UTFPR e estagiário na
          DIPROSI/COGETI, onde atuo na manutenção e evolução de sistemas institucionais
          com PHP, PostgreSQL e Docker. Aqui reúno meus principais projetos em web,
          backend e visualização interativa.
        </p>
        <div className="hero__actions">
          <a className="button button--primary" href="#projetos">
            Ver projetos
            <Icon name="arrowDown" size={17} />
          </a>
          <a
            className="button button--quiet"
            href="https://www.linkedin.com/in/luizfelipefernanderamos/"
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="linkedin" size={17} />
            LinkedIn
          </a>
          <a
            className="button button--quiet"
            href="https://github.com/LFelipeRamos"
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="github" size={17} />
            GitHub
          </a>
          <a className="button button--quiet" href="#contato">
            <Icon name="mail" size={17} />
            Contato
          </a>
        </div>
      </div>

      <figure className="hero-showcase">
        <div className="hero-showcase__chrome">
          <span className="visual-window__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="hero-showcase__url">dice-dragons.vercel.app</span>
          <span className="hero-showcase__badge">Destaque</span>
        </div>
        <div className="hero-showcase__frame">
          <img
            src="./previews/dices-dragons.jpg"
            alt="Captura real da interface do aplicativo Dice & Dragons"
            width={1280}
            height={800}
            loading="eager"
          />
        </div>
        <figcaption className="hero-showcase__caption">
          <div>
            <strong>Dice &amp; Dragons</strong>
            <span>PWA offline-first em React 19, TypeScript e IndexedDB</span>
          </div>
          <a
            className="hero-showcase__link"
            href="https://dice-dragons.vercel.app"
            target="_blank"
            rel="noreferrer"
          >
            Abrir app <Icon name="arrowUpRight" size={15} />
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
