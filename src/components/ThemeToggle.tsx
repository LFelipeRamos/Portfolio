import { Icon } from './Icon';
import type { Theme } from '../hooks/useTheme';

interface ThemeToggleProps {
  theme: Theme;
  onToggle: () => void;
}

export function ThemeToggle({ theme, onToggle }: ThemeToggleProps) {
  const nextTheme = theme === 'dark' ? 'claro' : 'escuro';

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Mudar para tema ${nextTheme}`}
      title={`Tema ${nextTheme}`}
      aria-pressed={theme === 'light'}
      onClick={onToggle}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
      <span className="theme-toggle__label">{theme === 'dark' ? 'Claro' : 'Escuro'}</span>
    </button>
  );
}
