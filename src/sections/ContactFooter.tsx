import { Icon } from '../components/Icon';

export function ContactFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell">
        <div className="contact-block">
          <p className="eyebrow">próximo fluxo</p>
          <h2>Tem um problema para organizar?</h2>
          <p>
            O canal público disponível é o GitHub. Se quiser conversar sobre uma ideia, um
            sistema ou uma decisão técnica, comece por lá.
          </p>
          <a
            className="button button--primary"
            href="https://github.com/LFelipeRamos"
            target="_blank"
            rel="noreferrer"
          >
            Falar pelo GitHub <Icon name="arrowUpRight" size={17} />
          </a>
        </div>
        <div className="footer-bar">
          <a className="footer-brand" href="#top">
            <span>LF</span> Luiz Felipe Ramos
          </a>
          <span>portfólio público · construído com React + CSS</span>
          <a href="#top" className="back-to-top">
            voltar ao topo <Icon name="arrowUpRight" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
