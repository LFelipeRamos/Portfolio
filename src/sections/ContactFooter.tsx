import { useState } from 'react';
import { Icon } from '../components/Icon';

const CONTACT_EMAIL = 'lframoscontato@gmail.com';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  }

  return (
    <footer className="site-footer" id="contato">
      <div className="section-shell">
        <div className="contact-block">
          <p className="eyebrow">contato direto</p>
          <h2>Vamos conversar.</h2>
          <p>
            Aberto para falar sobre projetos, arquitetura, desenvolvimento web/backend ou
            novas oportunidades. Os canais abaixo vão direto para mim.
          </p>

          <div className="contact-actions">
            <a className="button button--primary" href={`mailto:${CONTACT_EMAIL}`}>
              <Icon name="mail" size={17} />
              Enviar e-mail
            </a>
            <button
              type="button"
              className="button button--quiet"
              onClick={handleCopyEmail}
            >
              <Icon name={copied ? 'check' : 'copy'} size={17} />
              {copied ? 'E-mail copiado' : CONTACT_EMAIL}
            </button>
            <a
              className="button button--quiet"
              href="https://www.linkedin.com/in/luizfelipefernanderamos/"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="linkedin" size={17} />
              LinkedIn
              <Icon name="arrowUpRight" size={15} />
            </a>
            <a
              className="button button--quiet"
              href="https://github.com/LFelipeRamos"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="github" size={17} />
              Ver perfil no GitHub
              <Icon name="arrowUpRight" size={15} />
            </a>
          </div>
        </div>

        <div className="footer-bar">
          <a className="footer-brand" href="#top">
            <span>LF</span> Luiz Felipe Ramos
          </a>
          <span>Cornélio Procópio, PR · React + TypeScript + Vite</span>
          <a href="#top" className="back-to-top">
            voltar ao topo <Icon name="arrowUpRight" size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
