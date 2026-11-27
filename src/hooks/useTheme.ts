import { useEffect, useState } from 'react';

export type Theme = 'dark' | 'light';

const THEME_KEY = 'portfolio-theme';

function getInitialTheme(): Theme {
  let storedTheme: string | null = null;

  try {
    storedTheme = window.localStorage.getItem(THEME_KEY);
  } catch {
    // Ambientes com storage bloqueado seguem a preferência do sistema.
  }

  if (storedTheme === 'dark' || storedTheme === 'light') {
    return storedTheme;
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;

    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#101318' : '#f5f6f7');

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
