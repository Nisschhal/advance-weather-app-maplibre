/**
 * Hooks
 */

import { useState, useContext, useEffect, createContext } from 'react';

/**
 * Types
 *
 */

type Theme = 'dark' | 'light' | 'system';

type ThemeProviderProps = {
  children: React.ReactNode;
  defaultTheme?: Theme;
  storageKey?: string;
};

type ThemeProviderState = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

const initialState: ThemeProviderState = {
  theme: 'system',
  setTheme: () => null,
};

/**
 * Context for ThemeProvider
 */
const ThemeProviderContext = createContext<ThemeProviderState>(initialState);

export const ThemeProvider = ({
  children,
  defaultTheme = 'system',
  storageKey = 'vite-ui-theme',
  ...props
}: ThemeProviderProps) => {
  const [theme, setTheme] = useState<Theme>(
    () => (localStorage.getItem(storageKey) as Theme) || defaultTheme,
  );

  useEffect(() => {
    // Get the root/Document
    const root = window.document.documentElement;

    root.classList.remove('light', 'dark');

    // System theme
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefer-color-scheme: dark)')
        .matches
        ? 'dark'
        : 'light';

      root.classList.add(systemTheme);
      return;
    }

    // If not system
    root.classList.add(theme);
  }, [theme]);

  //   State/value for Context
  const value = {
    theme,
    setTheme: (theme: Theme) => {
      (localStorage.setItem(storageKey, theme), setTheme(theme));
    },
  };
  return (
    <ThemeProviderContext.Provider
      {...props}
      value={value}
    >
      {children}
    </ThemeProviderContext.Provider>
  );
};

// Use Theme context Hook
export const useTheme = () => {
  // Get the context
  const context = useContext(ThemeProviderContext);
  if (context === undefined) {
    throw new Error('useTheme must be within a ThemeProvider');
  }

  return context;
};
