import { useState } from 'react';
import { Icon } from '../components/Icon';

const CONTACT_EMAIL = 'lframoscontato@gmail.com';

export function ContactFooter() {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopyStatus('copied');
      window.setTimeout(() => setCopyStatus('idle'), 2600);
    } catch {
      setCopyStatus('fallback');
      window.setTimeout(() => setCopyStatus('idle'), 4000);
    }
  }

  return (
    <footer className="site-footer" id="contato" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-box">
          <div className="contact-box__copy">
            <h2 id="contact-title">Vamos conversar.</h2>
            <p>
              Aberto para falar sobre projetos, arquitetura, desenvolvimento web/backend
              ou oportunidades. Os canais abaixo vão direto para mim.
            </p>
            <p className="contact-box__email">
              E-mail direto: <strong>{CONTACT_EMAIL}</strong>
            </p>
            <p className="sr-only" role="status" aria-live="polite">
              {copyStatus === 'copied'
                ? `Endereço ${CONTACT_EMAIL} copiado para a área de transferência.`
                : copyStatus === 'fallback'
                  ? `Não foi possível copiar automaticamente. Use ${CONTACT_EMAIL}.`
                  : ''}
            </p>
          </div>

          <div className="contact-box__actions">
            <a className="btn btn--primary" href={`mailto:${CONTACT_EMAIL}`}>
              <Icon name="mail" size={16} />
              <span>Enviar e-mail</span>
            </a>

            <button type="button" className="btn btn--ghost" onClick={handleCopyEmail}>
              <Icon name={copyStatus === 'copied' ? 'check' : 'copy'} size={16} />
              <span>
                {copyStatus === 'copied'
                  ? 'E-mail copiado'
                  : copyStatus === 'fallback'
                    ? CONTACT_EMAIL
                    : 'Copiar e-mail'}
              </span>
            </button>

            <a
              className="btn btn--ghost"
              href="https://www.linkedin.com/in/luizfelipefernanderamos/"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="linkedin" size={16} />
              <span>LinkedIn</span>
              <Icon name="arrowUpRight" size={14} />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>

            <a
              className="btn btn--ghost"
              href="https://github.com/LFelipeRamos"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="github" size={16} />
              <span>GitHub</span>
              <Icon name="arrowUpRight" size={14} />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <a className="brand-link" href="#top">
            <span className="brand-link__mark" aria-hidden="true">
              LF
            </span>
            <span className="brand-link__name">Luiz Felipe Ramos</span>
          </a>

          <span className="footer-bottom__meta">
            Cornélio Procópio, PR · React 19 + TypeScript + Vite
          </span>

          <a href="#top" className="back-to-top">
            <span>Voltar ao topo</span>
            <Icon name="arrowUp" size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}
