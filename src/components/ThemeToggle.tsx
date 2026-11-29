import { Icon } from './Icon';
import { useTheme } from '../hooks/useTheme';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const nextTheme = theme === 'dark' ? 'claro' : 'escuro';

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Mudar para tema ${nextTheme}`}
      title={`Alternar para tema ${nextTheme}`}
      onClick={toggleTheme}
    >
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={16} />
      <span className="theme-toggle__label">{theme === 'dark' ? 'Claro' : 'Escuro'}</span>
    </button>
  );
}
