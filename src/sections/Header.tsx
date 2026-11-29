import { ThemeToggle } from '../components/ThemeToggle';

interface HeaderProps {
  activeSection: string;
}

const navItems = [
  { id: 'projetos', label: 'Projetos' },
  { id: 'experiencia', label: 'Trajetória' },
  { id: 'stack', label: 'Stack' },
  { id: 'contato', label: 'Contato' },
] as const;

export function Header({ activeSection }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="brand-link" href="#top">
          <span className="brand-link__mark" aria-hidden="true">
            LF
          </span>
          <span className="brand-link__name">Luiz Felipe Ramos</span>
        </a>

        <nav className="site-nav" aria-label="Navegação principal">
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

        <div className="site-header__actions">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
