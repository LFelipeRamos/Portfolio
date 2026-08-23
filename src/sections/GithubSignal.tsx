import { Icon } from '../components/Icon';
import { SectionIntro } from '../components/SectionIntro';
import type { GithubData } from '../types/github';

interface GithubSignalProps {
  data: GithubData;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
    .format(new Date(date))
    .replace('.', '');
}

function readableRepositoryName(name: string) {
  return name === 'Portfolio' ? 'este portfólio' : name;
}

export function GithubSignal({ data }: GithubSignalProps) {
  return (
    <section
      className="section-shell github-section"
      id="github"
      aria-labelledby="github-title"
    >
      <SectionIntro
        index="04"
        eyebrow="sinal público"
        title="O GitHub por trás da curadoria"
        titleId="github-title"
        description="Um retrato curto do perfil público consultado para construir esta seleção. Os números aqui são contexto, não troféus."
      />
      <div className="github-panel">
        <div className="github-panel__summary">
          <div className="github-panel__icon">
            <Icon name="github" size={28} />
          </div>
          <div>
            <p className="eyebrow">github.com/{data.profile.login}</p>
            <h3>Repositórios abertos, ideias em movimento.</h3>
            <a
              className="text-link"
              href={data.profile.htmlUrl}
              target="_blank"
              rel="noreferrer"
            >
              Abrir perfil <Icon name="arrowUpRight" size={15} />
            </a>
          </div>
        </div>
        <div className="github-panel__stats">
          <div className="github-stat">
            <strong>{data.profile.publicRepos}</strong>
            <span>repositórios públicos</span>
          </div>
          <div className="github-stat">
            <strong>{data.verifiedDemos}</strong>
            <span>demo atualmente confirmada</span>
          </div>
          <div className="github-stat github-stat--wide">
            <strong>{formatDate(data.profile.createdAt)}</strong>
            <span>primeiro registro do perfil</span>
          </div>
        </div>
        <div className="github-panel__bottom">
          <div className="language-signal">
            <span className="signal-label">linguagens que aparecem no trabalho</span>
            <div className="language-list">
              {data.recurringLanguages.map((language, index) => (
                <span key={language}>
                  <i className={`language-dot language-dot--${(index % 4) + 1}`} />
                  {language}
                </span>
              ))}
            </div>
          </div>
          <div className="recent-repositories">
            <span className="signal-label">atividade recente</span>
            <ul>
              {data.latestRepositories.map((repository) => (
                <li key={repository.name}>
                  <a href={repository.htmlUrl} target="_blank" rel="noreferrer">
                    <span>{readableRepositoryName(repository.name)}</span>
                    <small>{formatDate(repository.updatedAt)}</small>
                    <Icon name="arrowUpRight" size={14} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
