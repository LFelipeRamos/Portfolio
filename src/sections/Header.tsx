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
            <small>sistemas web</small>
          </span>
        </a>

        <nav className="site-nav" aria-label="Navegação principal">
          <a href="#projetos">Projetos</a>
          <a href="#sobre">Sobre</a>
          <a href="#stack">Stack</a>
          <a href="#github">GitHub</a>
        </nav>

        <div className="site-header__actions">
          <a
            className="github-link"
            href="https://github.com/LFelipeRamos"
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir GitHub de Luiz Felipe Ramos"
          >
            <Icon name="github" size={18} />
            <span>GitHub</span>
          </a>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </div>
    </header>
  );
}
