import { Icon } from '../components/Icon';
import type { GithubData } from '../types/github';

interface HeroProps {
  github: GithubData;
}

export function Hero({ github }: HeroProps) {
  return (
    <section className="hero section-shell" id="top" aria-labelledby="hero-title">
      <div className="hero__copy">
        <p className="eyebrow eyebrow--signal">
          <span className="status-dot" />
          desenvolvedor web ·{' '}
          {github.profile.location.split(' - ')[1]?.split('/')[0] ?? 'BR'}
        </p>
        <h1 id="hero-title">
          Sistemas claros
          <span>para problemas que não são.</span>
        </h1>
        <p className="hero__lede">
          Eu construo produtos e APIs que organizam fluxos reais — do catálogo e checkout
          aos dados, permissões e regras que sustentam cada decisão.
        </p>
        <div className="hero__actions">
          <a className="button button--primary" href="#projetos">
            Ver projetos
            <Icon name="arrowDown" size={17} />
          </a>
          <a
            className="button button--quiet"
            href={github.profile.htmlUrl}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="github" size={17} />
            GitHub
          </a>
        </div>
        <div className="hero__meta" aria-label="Resumo do perfil público">
          <span>
            <strong>{github.profile.publicRepos}</strong> repositórios públicos
          </span>
          <span>
            <strong>{github.verifiedDemos}</strong> demo confirmada
          </span>
          <span>produto · dados · fundamentos</span>
        </div>
      </div>

      <div className="hero-art" aria-hidden="true">
        <div className="hero-art__label hero-art__label--top">/ 01 — system map</div>
        <div className="hero-art__label hero-art__label--bottom">
          build / learn / refine
        </div>
        <svg className="hero-art__svg" viewBox="0 0 720 620" role="presentation">
          <defs>
            <linearGradient id="hero-panel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#24242d" stopOpacity="0.8" />
              <stop offset="0.55" stopColor="#0a0a0d" stopOpacity="0.95" />
              <stop offset="1" stopColor="#31004f" stopOpacity="0.72" />
            </linearGradient>
            <linearGradient id="hero-edge" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#c084fc" stopOpacity="0.05" />
              <stop offset="0.5" stopColor="#a855f7" stopOpacity="0.9" />
              <stop offset="1" stopColor="#6e00a8" stopOpacity="0.05" />
            </linearGradient>
            <filter id="hero-blur" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="22" />
            </filter>
          </defs>
          <ellipse
            cx="500"
            cy="300"
            rx="190"
            ry="165"
            fill="#8b00d4"
            opacity="0.14"
            filter="url(#hero-blur)"
          />
          <path
            d="M150 96 514 42l111 122-65 297-340 47-115-150Z"
            fill="url(#hero-panel)"
            stroke="#272731"
            strokeWidth="1.5"
          />
          <path d="m514 42 86 102-46 266-65 51 65-297Z" fill="#050507" opacity="0.72" />
          <path
            d="m105 358 115 150 340-47"
            fill="none"
            stroke="url(#hero-edge)"
            strokeWidth="2"
          />
          <path
            d="m150 96 111 122 253-176M261 218l-41 290M261 218l339-74M261 218l-21 121 214 60 65-143-258-38Z"
            fill="none"
            stroke="#5c5c6b"
            strokeOpacity="0.4"
            strokeWidth="1"
          />
          <path
            d="m260 218 253-176M474 399l65-143M239 339l300-83"
            fill="none"
            stroke="#a855f7"
            strokeOpacity="0.68"
            strokeWidth="1.5"
          />
          <path
            d="m90 442 147-29 112 84M328 119l197 32 48 89"
            fill="none"
            stroke="#b875e9"
            strokeOpacity="0.25"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          <circle cx="261" cy="218" r="4" fill="#c084fc" />
          <circle cx="474" cy="399" r="4" fill="#8b00d4" />
          <circle cx="539" cy="256" r="4" fill="#c084fc" />
        </svg>
        <div className="hero-art__code">
          <span>const</span> domain = <em>understand</em>();
          <br />
          <span>return</span> product.<em>ship</em>();
        </div>
      </div>
    </section>
  );
}
