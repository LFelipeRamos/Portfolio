import { Icon } from '../components/Icon';
import { ThemeToggle } from '../components/ThemeToggle';
import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
}

export function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand" href="#top" aria-label="Ir para o início">
          <span className="brand__mark">LF</span>
          <span className="brand__text">
            <strong>Luiz Felipe</strong>
            <small>web &amp; sistemas</small>
          </span>
        </a>

        <nav className="site-nav" aria-label="Navegação principal">
          <a href="#projetos">Projetos</a>
          <a href="#experiencia">Experiência</a>
          <a href="#stack">Stack</a>
          <a href="#contato">Contato</a>
        </nav>

        <div className="site-header__actions">
          <a
            className="header-social"
            href="https://www.linkedin.com/in/luizfelipefernanderamos/"
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir LinkedIn de Luiz Felipe Ramos"
          >
            <Icon name="linkedin" size={17} />
            <span>LinkedIn</span>
          </a>
          <a
            className="header-social"
            href="https://github.com/LFelipeRamos"
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir GitHub de Luiz Felipe Ramos"
          >
            <Icon name="github" size={17} />
            <span>GitHub</span>
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
