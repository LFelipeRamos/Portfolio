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
      title={`Alternar para tema ${nextTheme}`}
      onClick={onToggle}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
      <span className="theme-toggle__label">{theme === 'dark' ? 'Claro' : 'Escuro'}</span>
    </button>
  );
}
