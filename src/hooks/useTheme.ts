import { useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

const THEME_KEY = 'portfolio-theme';

function getInitialTheme(): Theme {
  try {
    const storedTheme = window.localStorage.getItem(THEME_KEY);
    if (storedTheme === 'dark' || storedTheme === 'light') {
      return storedTheme;
    }
  } catch {
    // Ambientes com storage bloqueado mantêm o tema escuro padrão.
  }

  return 'dark';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#121316' : '#faf8f5');

    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // A alternância continua funcionando mesmo sem persistência disponível.
    }
  }, [theme]);

  return {
    theme,
    toggleTheme: () => setTheme((current) => (current === 'dark' ? 'light' : 'dark')),
  };
}
