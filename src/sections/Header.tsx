import { ThemeToggle } from '../components/ThemeToggle';
import type { Theme } from '../hooks/useTheme';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  activeSection: string;
}

const navItems = [
  { id: 'projetos', label: 'Projetos' },
  { id: 'experiencia', label: 'Trajetória' },
  { id: 'stack', label: 'Stack' },
  { id: 'contato', label: 'Contato' },
] as const;

export function Header({ theme, onToggleTheme, activeSection }: HeaderProps) {
  return (
    <header className="sheet-header">
      <div className="sheet-header__brand-cell">
        <a className="sheet-brand" href="#top">
          <span className="sheet-brand__mark" aria-hidden="true">
            LF
          </span>
          <span className="sheet-brand__text">
            <strong>Luiz Felipe Ramos</strong>
            <small>Portfólio técnico</small>
          </span>
        </a>
      </div>

      <nav className="sheet-nav" aria-label="Navegação principal">
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={activeSection === item.id ? 'is-active' : undefined}
            aria-current={activeSection === item.id ? 'location' : undefined}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="sheet-header__meta-cell">
        <span className="sheet-header__sheet-id" aria-hidden="true">
          FOLHA 01 · UTFPR
        </span>
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </div>
    </header>
  );
}
